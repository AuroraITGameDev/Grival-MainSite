const express = require('express')
const app = express()
const fs = require('fs')

app.get('/api/products', (req, res) => {
    const data = fs.readFileSync('./data/products.json', 'utf8')
    let products = JSON.parse(data)

    const { minPrice, maxPrice, inStock } = req.query

    const compatibleBrands = req.query.compatibleBrands
    const compatibleModels = req.query.compatibleModels
    const category = req.query.category

    if (minPrice && minPrice > 1) products = products.filter(product => product.price >= Number(minPrice))
    if (maxPrice && maxPrice < 99999) products = products.filter(product => product.price <= Number(maxPrice))
    if (inStock === 'true') products = products.filter(product => product.inStock === true)

    if (category) {
        const array = Array.isArray(category) ? category : [category]
        products = products.filter(product => product.category.some(categ => array.includes(categ)))
    }
    if (compatibleBrands) {
        const array = Array.isArray(compatibleBrands) ? compatibleBrands : [compatibleBrands]
        products = products.filter(product => product.compatibleBrands.some(brand => array.includes(brand)))
    }
    if (compatibleModels) {
        const array = Array.isArray(compatibleModels) ? compatibleModels : [compatibleModels]
        products = products.filter(product => product.compatibleModels.some(model => array.includes(model)))
    }

    const page = Number(req.query.page) || 1
    const limit = 15
    const total = products.length
    const start = (page - 1) * limit
    const items = products.slice(start, start + limit)

    res.json({ items, total })
})

app.listen(4000, () => { console.log('server started') })