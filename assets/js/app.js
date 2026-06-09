const SUPABASE_URL = 'https://ekyiphmcvphmvburvwly.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreWlwaG1jdnBobXZidXJ2d2x5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MjQ2ODksImV4cCI6MjA5NjUwMDY4OX0.KItiyJSrHpxfsfxnZnX_5HqrknBjTr9xggoKTknedMA'
supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY)

async function getProducts() {
    const { data, error } = await supabase.from('products').select('*, categories(name)').order('created_at', { ascending: false })
    return { data, error }
}
async function createProduct(product) {
    const { data, error } = await supabase.from('products').insert([product]).select()
    return { data, error }
}
async function updateProduct(id, product) {
    const { data, error } = await supabase.from('products').update({ ...product, updated_at: new Date() }).eq('id', id).select()
    return { data, error }
}
async function deleteProduct(id) {
    const { error } = await supabase.from('products').delete().eq('id', id)
    return { error }
}
async function getCategories() {
    const { data, error } = await supabase.from('categories').select('*').order('name')
    return { data, error }
}
async function createCategory(category) {
    const { data, error } = await supabase.from('categories').insert([category]).select()
    return { data, error }
}
async function updateCategory(id, category) {
    const { data, error } = await supabase.from('categories').update(category).eq('id', id).select()
    return { data, error }
}
async function deleteCategory(id) {
    const { error } = await supabase.from('categories').delete().eq('id', id)
    return { error }
}
async function getMovements() {
    const { data, error } = await supabase.from('inventory_movements').select('*, products(name, sku)').order('created_at', { ascending: false })
    return { data, error }
}
async function createMovement(movement) {
    const { data, error } = await supabase.from('inventory_movements').insert([movement]).select()
    return { data, error }
}
async function getDashboardStats() {
    const { data: products, error: pe } = await supabase.from('products').select('id, stock, min_stock')
    if (pe) return { error: pe }
    const { count: cc, error: ce } = await supabase.from('categories').select('*', { count: 'exact', head: true })
    if (ce) return { error: ce }
    const { data: rm, error: me } = await supabase.from('inventory_movements').select('*, products(name)').order('created_at', { ascending: false }).limit(5)
    if (me) return { error: me }
    const totalProducts = products.length
    const totalStock = products.reduce((s, p) => s + (p.stock || 0), 0)
    const lowStock = products.filter(p => p.stock <= p.min_stock).length
    return { data: { totalProducts, totalStock, categoriesCount: cc || 0, lowStock, recentMovements: rm }, error: null }
}
async function getProductsList() {
    const { data, error } = await supabase.from('products').select('id, name, stock').order('name')
    return { data, error }
}
async function uploadImage(file) {
    const ext = file.name.split('.').pop()
    const name = Date.now() + '_' + Math.random().toString(36).substring(2) + '.' + ext
    const { error } = await supabase.storage.from('product-images').upload(name, file)
    if (error) return { url: null, error }
    const { data: urlData } = supabase.storage.from('product-images').getPublicUrl(name)
    return { url: urlData.publicUrl, error: null }
}
async function signUp(email, password) {
    return await supabase.auth.signUp({ email, password })
}
async function signIn(email, password) {
    return await supabase.auth.signInWithPassword({ email, password })
}
async function signOut() {
    return await supabase.auth.signOut()
}
async function getSession() {
    const { data: { session }, error } = await supabase.auth.getSession()
    return { session, error }
}
function onAuth(callback) {
    supabase.auth.onAuthStateChange((event, session) => callback(event, session))
}
