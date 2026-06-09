Este es un diseño integral para tu sistema de inventario. Al usar **Supabase** como backend y **JavaScript puro** (Vanilla JS) en el frontend, aprovecharemos la potencia de PostgreSQL y la simplicidad de las APIs modernas.

---

### 1. Modelo de Datos (Esquema Relacional)

Para Supabase (PostgreSQL), este es el diseño de tablas recomendado:

#### Tabla: `categories` (Categorías)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | uuid (PK) | Identificador único (Generado por defecto). |
| `name` | varchar | Nombre de la categoría (ej. Electrónica). |
| `description` | text | Breve descripción. |
| `created_at` | timestamp | Fecha de creación. |

#### Tabla: `products` (Productos)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | uuid (PK) | Identificador único. |
| `sku` | varchar (Unique) | Código de barras o SKU único. |
| `name` | varchar | Nombre del producto. |
| `description` | text | Detalles del producto. |
| `price` | numeric | Precio unitario. |
| `stock` | integer | Cantidad actual disponible. |
| `min_stock` | integer | Alerta de stock mínimo. |
| `category_id` | uuid (FK) | Relación con `categories`. |
| `image_url` | text | URL de la imagen (Supabase Storage). |

#### Tabla: `suppliers` (Proveedores)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | uuid (PK) | Identificador único. |
| `name` | varchar | Nombre de la empresa/proveedor. |
| `contact` | varchar | Nombre de la persona de contacto. |
| `phone` | varchar | Teléfono de contacto. |
| `email` | varchar | Correo electrónico. |

#### Tabla: `inventory_movements` (Movimientos de Stock)
*Esta tabla es crucial para la trazabilidad (entradas y salidas).*
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | uuid (PK) | Identificador único. |
| `product_id` | uuid (FK) | Producto afectado. |
| `type` | varchar | 'IN' (Entrada) o 'OUT' (Salida). |
| `quantity` | integer | Cantidad movida. |
| `reason` | text | Motivo (Compra, Venta, Ajuste, Daño). |
| `user_id` | uuid (FK) | Usuario que realizó el movimiento (Auth.users). |
| `created_at` | timestamp | Fecha del movimiento. |

---

### 2. Informe de Especificaciones de Software

#### A. Información General del Proyecto
*   **Nombre del Sistema:** Sistema de Gestión de Inventario (SGI).
*   **Propósito:** Administrar de forma eficiente el stock, registrar movimientos de entrada/salida y alertar sobre inventario bajo.
*   **Arquitectura:** Cliente-Servidor (Serverless Backend).

#### B. Stack Tecnológico
*   **Backend & DB:** Supabase (PostgreSQL para datos, Auth para usuarios, Storage para imágenes).
*   **Frontend:** HTML5, JavaScript Puro (ES6+).
*   **Comunicación:** AJAX / Fetch API (mediante el cliente de Supabase).
*   **Estilos:** Tailwind CSS (via CDN o PostCSS) para un diseño responsivo.
*   **Tipografía:** Google Fonts (Inter o Roboto recomendadas).

#### C. Requisitos Funcionales
1.  **Gestión de Inventario (CRUD):** Crear, leer, actualizar y eliminar productos.
2.  **Control de Stock:** Incrementar o decrementar existencias manualmente o mediante registro de movimientos.
3.  **Categorización:** Agrupar productos para facilitar la búsqueda.
4.  **Sistema de Movimientos:** Historial detallado de quién movió qué, cuándo y por qué.
5.  **Autenticación:** Login y Registro de usuarios gestionado por Supabase Auth.
6.  **Alertas:** Visualización de productos que están por debajo del `min_stock`.
7.  **Dashboard:** Resumen visual de total de productos, categorías y movimientos recientes.

#### D. Especificaciones Técnicas
*   **Interfaz de Usuario (UI):**
    *   Uso de clases de **Tailwind CSS** para evitar archivos CSS pesados.
    *   Diseño "Mobile-First" para uso en almacenes con tablets o teléfonos.
*   **Manejo de Datos:**
    *   Uso del SDK de Supabase (`@supabase/supabase-js`) para simplificar las peticiones AJAX.
    *   Implementación de RLS (Row Level Security) en Supabase para que solo usuarios autenticados vean los datos.
*   **Rendimiento:**
    *   Carga de fuentes optimizada desde Google Fonts (Display Swap).
    *   Uso de JavaScript asíncrono (`async/await`) para no bloquear el hilo principal.

---

### 3. Ejemplo de Estructura de Proyecto

```text
/
├── index.html          # Dashboard y Login
├── products.html       # Gestión de productos
├── movements.html      # Historial de entradas/salidas
├── /assets
│   ├── /js
│   │   ├── auth.js     # Lógica de login/sesión
│   │   ├── main.js     # Conexión con Supabase y lógica general
│   │   └── ui.js       # Manipulación del DOM y Tailwind dinámico
│   └── /css
│       └── style.css   # Configuraciones extra de Tailwind
└── /img                # Iconos y recursos estáticos
```

### 4. Fragmento de código clave (Conexión Supabase)

En tu `main.js`, así configurarías la comunicación (sustituyendo AJAX tradicional por el cliente de Supabase que es más eficiente):

```javascript
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://tu-url.supabase.co'
const supabaseKey = 'tu-anon-key'
const supabase = createClient(supabaseUrl, supabaseKey)

// Función para obtener productos (Equivalente a una petición GET AJAX)
async function getProducts() {
    const { data, error } = await supabase
        .from('products')
        .select(`
            *,
            categories ( name )
        `)
    
    if (error) console.error('Error:', error)
    else renderProductsTable(data)
}
```
