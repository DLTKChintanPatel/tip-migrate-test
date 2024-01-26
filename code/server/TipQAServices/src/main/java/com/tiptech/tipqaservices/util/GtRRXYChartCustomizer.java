// LINT_TAG A44430E9CBA842A6789ACA5040E81997765181F74DEF3127D8B36B282002D184
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqaservices.enums.ReportEnums.GT_RR_APPRAISER_CHART_SERIES_TYPE;
import java.awt.Color;
import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.plot.XYPlot;
import org.jfree.chart.renderer.xy.XYItemRenderer;
import org.jfree.data.xy.XYDataset;

public class GtRRXYChartCustomizer implements JRChartCustomizer {
    
    @Override
    public void customize(JFreeChart chart, JRChart jasperChart) {
        XYPlot categoryPlot=chart.getXYPlot();
        XYItemRenderer renderer=(XYItemRenderer) categoryPlot.getRenderer();
        XYDataset catDS = categoryPlot.getDataset();

        for (int i = 0; i < catDS.getSeriesCount(); i++) {
            Color seriesColor = null;
            try {
                GT_RR_APPRAISER_CHART_SERIES_TYPE series = GT_RR_APPRAISER_CHART_SERIES_TYPE
                        .valueOf(catDS.getSeriesKey(i).toString().toUpperCase());
                seriesColor = series.getSeriesColor();
            } catch(Exception ex) {
                ex.printStackTrace();
            }
            if(seriesColor != null) {
                renderer.setSeriesPaint(i, seriesColor);
            }
        }
    }
    
}
