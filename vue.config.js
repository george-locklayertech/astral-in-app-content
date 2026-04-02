const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: false,
  productionSourceMap: false,
  chainWebpack: config => {
    // 图片资源内联阈值提高到 8KB，减少 HTTP 请求
    config.module
      .rule('images')
      .set('parser', {
        dataUrlCondition: {
          maxSize: 8 * 1024
        }
      })
  },
  configureWebpack: {
    optimization: {
      splitChunks: {
        chunks: 'all',
        maxSize: 200000,
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name(module) {
              const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)[1]
              return `vendor.${packageName.replace('@', '')}`
            },
            priority: 10
          }
        }
      }
    }
  }
})
