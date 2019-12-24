// LINT_TAG ED98B96409F7F6588686F09D02D3E3065F17E324819AA02091A7AFBFA4046AC6
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqaservices.enums.ReportEnums.GT_RR_APPRAISER_CHART_SERIES_TYPE;
import java.awt.Color;
import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.CategoryItemRenderer;
import org.jfree.data.category.CategoryDataset;

public class GtRRXYChartCustomizer implements JRChartCustomizer {
    
    @Override
    public void customize(JFreeChart chart, JRChart jasperChart) {
        CategoryPlot categoryPlot=chart.getCategoryPlot();
        CategoryItemRenderer renderer=(CategoryItemRenderer) categoryPlot.getRenderer();
        CategoryDataset catDS = categoryPlot.getDataset();

        for (int i = 0; i < catDS.getRowCount(); i++) {
            Color seriesColor = null;
            try {
                GT_RR_APPRAISER_CHART_SERIES_TYPE series = GT_RR_APPRAISER_CHART_SERIES_TYPE
                        .valueOf(catDS.getRowKey(i).toString().toUpperCase());
                seriesColor = series.getSeriesColor();
            } catch(Exception ex) {
                ex.printStackTrace();
            }
            if(seriesColor != null) {
                renderer.setSeriesPaint(catDS.getRowIndex(catDS.getRowKey(i)), seriesColor);
            }
        }
    }
    
}
