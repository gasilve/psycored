'use client'

import { useState } from 'react'
import { Calculator, Flame, Cookie, Droplets, Info, AlertTriangle } from 'lucide-react'

export default function CalculadorasPage() {
  // Calculadora de flor
  const [flowerWeight, setFlowerWeight] = useState('')
  const [flowerThc, setFlowerThc] = useState('')
  const [flowerResult, setFlowerResult] = useState<number | null>(null)

  // Calculadora de comestibles
  const [edibleWeight, setEdibleWeight] = useState('')
  const [ediblePercent, setEdiblePercent] = useState('')
  const [edibleResult, setEdibleResult] = useState<number | null>(null)

  // Calculadora de manteca
  const [butterFlower, setButterFlower] = useState('')
  const [butterThc, setButterThc] = useState('')
  const [butterWeight, setButterWeight] = useState('')
  const [butterResult, setButterResult] = useState<{ total: number; perGram: number } | null>(null)

  // Calculadora de aceite
  const [oilMl, setOilMl] = useState('')
  const [oilMgMl, setOilMgMl] = useState('')
  const [oilResult, setOilResult] = useState<number | null>(null)

  const calculateFlower = () => {
    const weight = parseFloat(flowerWeight)
    const thc = parseFloat(flowerThc)
    if (weight && thc) {
      // 1g = 1000mg, y aplicamos factor de absorción (~0.3 para fumar)
      const result = weight * 1000 * (thc / 100) * 0.3
      setFlowerResult(Math.round(result))
    }
  }

  const calculateEdible = () => {
    const weight = parseFloat(edibleWeight)
    const percent = parseFloat(ediblePercent)
    if (weight && percent) {
      const result = weight * (percent / 100)
      setEdibleResult(Math.round(result * 10) / 10)
    }
  }

  const calculateButter = () => {
    const flower = parseFloat(butterFlower)
    const thc = parseFloat(butterThc)
    const butter = parseFloat(butterWeight)
    if (flower && thc && butter) {
      // Factor de extracción ~0.6 para manteca
      const total = flower * 1000 * (thc / 100) * 0.6
      const perGram = total / butter
      setButterResult({ total: Math.round(total), perGram: Math.round(perGram * 10) / 10 })
    }
  }

  const calculateOil = () => {
    const ml = parseFloat(oilMl)
    const mgMl = parseFloat(oilMgMl)
    if (ml && mgMl) {
      setOilResult(Math.round(ml * mgMl * 10) / 10)
    }
  }

  return (
    <div className="container-custom py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-orange-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Calculator className="w-8 h-8 text-orange-400" />
        </div>
        <h1 className="section-title">Calculadoras de Dosis</h1>
        <p className="section-subtitle mx-auto">
          Herramientas para estimar contenido de cannabinoides en diferentes productos.
        </p>
      </div>

      {/* Warning */}
      <div className="max-w-3xl mx-auto mb-12 p-4 bg-yellow-600/10 border border-yellow-600/30 rounded-xl">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-400 mb-1">Importante</h3>
            <p className="text-yellow-200/70 text-sm">
              Estas calculadoras proporcionan estimaciones aproximadas. Los resultados reales pueden variar 
              según la calidad del producto, método de consumo, y otros factores. Si sos nuevo, 
              empezá siempre con dosis bajas y esperá a sentir los efectos antes de consumir más.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto grid gap-8">
        {/* Calculadora de Flor */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center">
              <Flame className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Flor (Fumar/Vaporizar)</h2>
              <p className="text-gray-500 text-sm">Estima el THC absorbido al fumar</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="label">Peso de la flor (g)</label>
              <input
                type="number"
                value={flowerWeight}
                onChange={(e) => setFlowerWeight(e.target.value)}
                placeholder="0.5"
                className="input"
                step="0.1"
              />
            </div>
            <div>
              <label className="label">% de THC</label>
              <input
                type="number"
                value={flowerThc}
                onChange={(e) => setFlowerThc(e.target.value)}
                placeholder="20"
                className="input"
              />
            </div>
            <div className="flex items-end">
              <button onClick={calculateFlower} className="btn-primary w-full">
                Calcular
              </button>
            </div>
          </div>

          {flowerResult !== null && (
            <div className="mt-4 p-4 bg-green-600/10 border border-green-600/30 rounded-lg">
              <p className="text-green-400">
                THC absorbido aproximado: <span className="text-2xl font-bold">{flowerResult}mg</span>
              </p>
              <p className="text-gray-500 text-sm mt-1">
                (Factor de absorción ~30% aplicado)
              </p>
            </div>
          )}
        </div>

        {/* Calculadora de Comestibles */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-yellow-600/20 rounded-xl flex items-center justify-center">
              <Cookie className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Comestibles</h2>
              <p className="text-gray-500 text-sm">Calcula mg de cannabinoides en un producto</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="label">Peso del producto (mg)</label>
              <input
                type="number"
                value={edibleWeight}
                onChange={(e) => setEdibleWeight(e.target.value)}
                placeholder="10000"
                className="input"
              />
              <p className="text-xs text-gray-600 mt-1">1g = 1000mg</p>
            </div>
            <div>
              <label className="label">% de cannabinoides</label>
              <input
                type="number"
                value={ediblePercent}
                onChange={(e) => setEdiblePercent(e.target.value)}
                placeholder="10"
                className="input"
                step="0.1"
              />
            </div>
            <div className="flex items-end">
              <button onClick={calculateEdible} className="btn-primary w-full">
                Calcular
              </button>
            </div>
          </div>

          {edibleResult !== null && (
            <div className="mt-4 p-4 bg-yellow-600/10 border border-yellow-600/30 rounded-lg">
              <p className="text-yellow-400">
                Contenido total: <span className="text-2xl font-bold">{edibleResult}mg</span>
              </p>
            </div>
          )}
        </div>

        {/* Calculadora de Manteca */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-orange-600/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🧈</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Manteca/Aceite Cannábico</h2>
              <p className="text-gray-500 text-sm">Estima la potencia de tu preparación</p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="label">Flor usada (g)</label>
              <input
                type="number"
                value={butterFlower}
                onChange={(e) => setButterFlower(e.target.value)}
                placeholder="7"
                className="input"
              />
            </div>
            <div>
              <label className="label">% THC de la flor</label>
              <input
                type="number"
                value={butterThc}
                onChange={(e) => setButterThc(e.target.value)}
                placeholder="20"
                className="input"
              />
            </div>
            <div>
              <label className="label">Manteca final (g)</label>
              <input
                type="number"
                value={butterWeight}
                onChange={(e) => setButterWeight(e.target.value)}
                placeholder="100"
                className="input"
              />
            </div>
            <div className="flex items-end">
              <button onClick={calculateButter} className="btn-primary w-full">
                Calcular
              </button>
            </div>
          </div>

          {butterResult !== null && (
            <div className="mt-4 p-4 bg-orange-600/10 border border-orange-600/30 rounded-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">THC total en la manteca</p>
                  <p className="text-orange-400 text-2xl font-bold">{butterResult.total}mg</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">THC por gramo de manteca</p>
                  <p className="text-orange-400 text-2xl font-bold">{butterResult.perGram}mg/g</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-2">
                (Factor de extracción ~60% aplicado)
              </p>
            </div>
          )}
        </div>

        {/* Calculadora de Aceite/Tintura */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center">
              <Droplets className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Aceite/Tintura (por gotero)</h2>
              <p className="text-gray-500 text-sm">Calcula la dosis en base a la concentración</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="label">Cantidad a tomar (ml)</label>
              <input
                type="number"
                value={oilMl}
                onChange={(e) => setOilMl(e.target.value)}
                placeholder="0.5"
                className="input"
                step="0.1"
              />
              <p className="text-xs text-gray-600 mt-1">1 gotero ≈ 1ml</p>
            </div>
            <div>
              <label className="label">Concentración (mg/ml)</label>
              <input
                type="number"
                value={oilMgMl}
                onChange={(e) => setOilMgMl(e.target.value)}
                placeholder="30"
                className="input"
              />
            </div>
            <div className="flex items-end">
              <button onClick={calculateOil} className="btn-primary w-full">
                Calcular
              </button>
            </div>
          </div>

          {oilResult !== null && (
            <div className="mt-4 p-4 bg-purple-600/10 border border-purple-600/30 rounded-lg">
              <p className="text-purple-400">
                Dosis: <span className="text-2xl font-bold">{oilResult}mg</span>
              </p>
            </div>
          )}
        </div>

        {/* Guía de dosificación */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
              <Info className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Guía de Dosificación THC</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-600/10 border border-green-600/30 rounded-lg">
              <h3 className="font-semibold text-green-400 mb-2">Microdosis</h3>
              <p className="text-2xl font-bold text-white">1-2.5mg</p>
              <p className="text-gray-500 text-sm mt-2">
                Efectos sutiles, bueno para principiantes o uso terapéutico
              </p>
            </div>
            <div className="p-4 bg-yellow-600/10 border border-yellow-600/30 rounded-lg">
              <h3 className="font-semibold text-yellow-400 mb-2">Dosis Baja</h3>
              <p className="text-2xl font-bold text-white">2.5-5mg</p>
              <p className="text-gray-500 text-sm mt-2">
                Efectos leves, relajación, ideal para usuarios nuevos
              </p>
            </div>
            <div className="p-4 bg-orange-600/10 border border-orange-600/30 rounded-lg">
              <h3 className="font-semibold text-orange-400 mb-2">Dosis Moderada</h3>
              <p className="text-2xl font-bold text-white">5-15mg</p>
              <p className="text-gray-500 text-sm mt-2">
                Efectos pronunciados, usuarios con algo de tolerancia
              </p>
            </div>
            <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-lg">
              <h3 className="font-semibold text-red-400 mb-2">Dosis Alta</h3>
              <p className="text-2xl font-bold text-white">15-30mg+</p>
              <p className="text-gray-500 text-sm mt-2">
                Efectos fuertes, solo usuarios experimentados
              </p>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            ⚠️ Con comestibles, esperá al menos 2 horas antes de consumir más. Los efectos pueden tardar en aparecer.
          </p>
        </div>
      </div>
    </div>
  )
}
