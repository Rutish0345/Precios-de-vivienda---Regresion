import joblib
import numpy as np
from flask import Flask, request, render_template_string

app = Flask(__name__)

# Cargar artefactos al iniciar
modelo           = joblib.load('modelo_viviendas.pkl')
scaler           = joblib.load('scaler_viviendas.pkl')
features         = joblib.load('features_viviendas.pkl')   # lista de 9 nombres
X_cols           = joblib.load('X_cols.pkl')               # lista de 79 nombres
selector_indices = joblib.load('selector_indices.pkl')     # indices de las 9 features

HTML = """
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Prediccion de Precio de Vivienda</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; max-width: 620px; margin: 40px auto;
           padding: 0 20px; background: #f0f2f5; }
    h1   { color: #2c3e50; text-align: center; margin-bottom: 6px; }
    p.sub { text-align:center; color:#888; margin-bottom: 24px; font-size:14px; }
    form { background: white; padding: 30px; border-radius: 10px;
           box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    .campo { margin-top: 14px; }
    label { display: block; font-weight: bold; color: #444; font-size: 14px; }
    small { font-weight: normal; color: #999; }
    input[type=number] { width: 100%; padding: 9px 10px; margin-top: 4px;
                         border: 1px solid #ddd; border-radius: 5px; font-size: 14px; }
    input[type=number]:focus { outline: none; border-color: #2c3e50; }
    button { width: 100%; margin-top: 26px; padding: 13px;
             background: #2c3e50; color: white; border: none;
             border-radius: 6px; font-size: 16px; cursor: pointer; }
    button:hover { background: #34495e; }
    .resultado { margin-top: 22px; padding: 18px; border-radius: 8px;
                 text-align: center; font-size: 22px; font-weight: bold; }
    .ok    { background: #d5e8d4; color: #27ae60; }
    .error { background: #f8d7da; color: #c0392b; font-size: 14px; }
  </style>
</head>
<body>
  <h1>Precio de Vivienda</h1>
  <p class="sub">Ingresa las caracteristicas de la casa para obtener el precio estimado</p>
  <form method="POST">
    {% for feat, label, unit, default in campos %}
    <div class="campo">
      <label>{{ label }} <small>({{ unit }})</small>
        <input type="number" name="{{ feat }}" value="{{ vals.get(feat, default) }}" required>
      </label>
    </div>
    {% endfor %}
    <button type="submit">Estimar Precio</button>
  </form>
  {% if resultado %}
    <div class="resultado {{ clase }}">{{ resultado }}</div>
  {% endif %}
</body>
</html>
"""

CAMPOS = [
    ('LotArea',      'Superficie del terreno',               'pie²',     '9600'),
    ('OverallQual',  'Calidad general de la casa',           '1 a 10',   '6'),
    ('BsmtFinSF1',   'Superficie terminada sotano tipo 1',   'pie²',     '0'),
    ('TotalBsmtSF',  'Superficie total del sotano',          'pie²',     '800'),
    ('1stFlrSF',     'Superficie primer piso',               'pie²',     '900'),
    ('2ndFlrSF',     'Superficie segundo piso (0 si N/A)',   'pie²',     '0'),
    ('GrLivArea',    'Superficie habitable sobre suelo',     'pie²',     '1500'),
    ('GarageCars',   'Capacidad del garaje',                 'autos',    '2'),
    ('GarageArea',   'Superficie del garaje',                'pie²',     '480'),
]

@app.route('/', methods=['GET', 'POST'])
def index():
    resultado = None
    clase = ''
    vals = {}
    if request.method == 'POST':
        try:
            vals = request.form.to_dict()
            # Construir fila completa de 79 features con ceros
            fila = np.zeros((1, len(X_cols)))
            for feat in features:
                idx = X_cols.index(feat)
                fila[0, idx] = float(vals[feat])
            # Escalar con el scaler original (79 features)
            fila_scaled = scaler.transform(fila)
            # Seleccionar las 9 features
            entrada = fila_scaled[:, selector_indices]
            # Predecir
            pred = modelo.predict(entrada)[0]
            resultado = f'Precio estimado: ${pred:,.0f} USD'
            clase = 'ok'
        except Exception as e:
            resultado = f'Error al predecir: {e}'
            clase = 'error'
    return render_template_string(HTML, resultado=resultado, vals=vals,
                                  clase=clase, campos=CAMPOS)

if __name__ == '__main__':
    app.run(debug=True)