// plugins/bundleAnalyzerPlugin.js
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

function bundleAnalyzerPlugin(context:any, options:any) {
  return {
    name: 'docusaurus-bundle-analyzer',
    configureWebpack(config:any, isServer:boolean) {
      if (!isServer) {
        return {
          plugins: [
            new BundleAnalyzerPlugin({
              analyzerMode: 'static',
              reportFilename: 'bundle-report.html',
              openAnalyzer: true,
              generateStatsFile: true,
              statsFilename: 'bundle-stats.json'
              
            }),
          ],
        };
      }
      return {};
    },
  };
}

module.exports = bundleAnalyzerPlugin;
