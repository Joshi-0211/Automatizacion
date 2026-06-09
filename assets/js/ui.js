function showToast(msg, type) {
    var colors = { success: 'bg-purple-600', error: 'bg-red-600', warning: 'bg-yellow-600', info: 'bg-purple-500' }
    var el = document.createElement('div')
    el.className = 'fixed top-4 right-4 z-50 ' + (colors[type] || colors.success) + ' text-white px-6 py-3 rounded-lg shadow-lg'
    el.textContent = msg
    document.body.appendChild(el)
    setTimeout(function () { el.style.opacity = '0'; setTimeout(function () { el.remove() }, 300) }, 3000)
}

function formatDate(d) {
    if (!d) return '-'
    return new Date(d).toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function formatCurrency(n) {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(n || 0)
}

function renderSidebar(active) {
    var s = document.getElementById('sidebar')
    if (!s) return
    var pages = [
        { id: 'dashboard', label: 'Dashboard', href: 'index.html' },
        { id: 'products', label: 'Productos', href: 'products.html' },
        { id: 'movements', label: 'Movimientos', href: 'movements.html' },
        { id: 'categories', label: 'Categorías', href: 'categories.html' }
    ]
    var html = '<div class="flex flex-col h-full"><div class="p-6"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">' +
        '<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg></div>' +
        '<div><h2 class="text-white font-bold text-lg">SGI</h2><p class="text-gray-400 text-xs">Inventario</p></div></div></div><nav class="flex-1 px-3 space-y-1">'
    for (var i = 0; i < pages.length; i++) {
        var p = pages[i]
        var cls = active === p.id ? 'bg-purple-900/50 text-white border-l-4 border-purple-500' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
        html += '<a href="' + p.href + '" class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition ' + cls + '">' +
            '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>' +
            p.label + '</a>'
    }
    html += '</nav><div class="p-4 border-t border-gray-700"><div class="flex items-center gap-3 px-4 py-2">' +
        '<div class="w-8 h-8 bg-purple-700 rounded-full flex items-center justify-center text-white text-sm font-medium" id="user-avatar">U</div>' +
        '<div class="flex-1 min-w-0"><p class="text-sm text-white truncate" id="user-email">Usuario</p></div>' +
        '<button id="logout-btn" class="text-gray-400 hover:text-white transition" title="Cerrar Sesión">' +
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>' +
        '</button></div></div></div>'
    s.innerHTML = html
    document.getElementById('logout-btn').addEventListener('click', function () {
        signOut().then(function () { window.location.href = 'index.html' })
    })
}

function renderModal(id, title, content) {
    var existing = document.getElementById(id)
    if (existing) existing.remove()
    var modal = document.createElement('div')
    modal.id = id
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/70'
    var closeBtn = document.createElement('button')
    closeBtn.className = 'text-gray-400 hover:text-white transition'
    closeBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>'
    closeBtn.onclick = function () { modal.remove() }
    var header = document.createElement('div')
    header.className = 'flex items-center justify-between p-6 border-b border-gray-700'
    var h3 = document.createElement('h3')
    h3.className = 'text-lg font-semibold text-white'
    h3.textContent = title
    header.appendChild(h3)
    header.appendChild(closeBtn)
    var body = document.createElement('div')
    body.className = 'p-6'
    if (typeof content === 'string') body.innerHTML = content
    else body.appendChild(content)
    var wrapper = document.createElement('div')
    wrapper.className = 'bg-gray-900 rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto border border-gray-700'
    wrapper.appendChild(header)
    wrapper.appendChild(body)
    modal.appendChild(wrapper)
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.remove() })
    document.body.appendChild(modal)
    return modal
}

function showConfirm(msg) {
    return new Promise(function (resolve) {
        var body = document.createElement('div')
        var p = document.createElement('p')
        p.className = 'text-gray-300 mb-6'
        p.textContent = msg
        body.appendChild(p)
        var btnDiv = document.createElement('div')
        btnDiv.className = 'flex gap-3 justify-end'
        var cancelBtn = document.createElement('button')
        cancelBtn.className = 'px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition'
        cancelBtn.textContent = 'Cancelar'
        cancelBtn.onclick = function () { modal.remove(); resolve(false) }
        var okBtn = document.createElement('button')
        okBtn.className = 'px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition'
        okBtn.textContent = 'Aceptar'
        okBtn.onclick = function () { modal.remove(); resolve(true) }
        btnDiv.appendChild(cancelBtn)
        btnDiv.appendChild(okBtn)
        body.appendChild(btnDiv)
        var modal = renderModal('confirm-modal', 'Confirmar', body)
    })
}
