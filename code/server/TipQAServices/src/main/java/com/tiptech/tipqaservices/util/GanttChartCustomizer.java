// LINT_TAG 3A3F049D2DF8CF9944E968971800D4934BBE121E18FB7A19D3F49FAD94E14183
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.util;

import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.block.BlockBorder;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.GanttRenderer;
import org.jfree.chart.title.LegendTitle;
import org.jfree.data.category.CategoryDataset;

import java.awt.*;
import java.util.HashMap;


public class GanttChartCustomizer implements JRChartCustomizer
{
    public void customize(JFreeChart chart, JRChart jasperChart)
    {
        //Here we got the JFreeChart object  and we can modify it as we like
        CategoryPlot plot = (CategoryPlot) chart.getPlot();
        //Cast to GanttRenderer
        GanttRenderer renderer = (GanttRenderer) plot.getRenderer();

        CategoryDataset data = plot.getDataset();

        HashMap<String, String> customMap = new HashMap<>();

        for (int i = 0; i < data.getRowCount(); i++) {
            if(customMap.containsKey(data.getRowKey(i).toString())) {
                renderer.setSeriesPaint(i, Color.decode(customMap.get(data.getRowKey(i).toString())));
            }
        }

        //Set colors as desired.
        renderer.setSeriesPaint(0, Color.decode("#3693F8"));
        renderer.setIncompletePaint(Color.decode("#E8EBF5"));
        renderer.setCompletePaint(Color.decode("#FF3333"));
        renderer.setSeriesPaint(1, Color.decode("#FF3333"));
        LegendTitle legend = chart.getLegend();
        legend.setBorder(0, 0, 0, 0);
        legend.setFrame(BlockBorder.NONE);
        renderer.setMaximumBarWidth(.08);
        renderer.setMinimumBarLength(0);
        renderer.setItemMargin(-.7);//as much margin decrease that much bar width increase//
    }
}

