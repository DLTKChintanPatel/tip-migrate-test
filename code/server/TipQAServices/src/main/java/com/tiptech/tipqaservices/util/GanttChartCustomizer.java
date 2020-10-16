// LINT_TAG 2CCE82FF90CBF407E18B4599960FE464BABEC3A6700191EA27B1C2D36C84A4A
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

import java.awt.*;


public class GanttChartCustomizer implements JRChartCustomizer
{
    public void customize(JFreeChart chart, JRChart jasperChart)
    {
        //Here we got the JFreeChart object  and we can modify it as we like
        CategoryPlot plot = (CategoryPlot) chart.getPlot();
        //Cast to GanttRenderer
        GanttRenderer renderer = (GanttRenderer) plot.getRenderer();

        //Set colors as desired.
        renderer.setSeriesPaint(0, Color.decode("#042f66"));
        renderer.setIncompletePaint(Color.decode("#E8EBF5"));
        renderer.setCompletePaint(Color.decode("#1979a9"));
        renderer.setSeriesPaint(1, Color.decode("#1979a9"));
        LegendTitle legend = chart.getLegend();
        legend.setBorder(0, 0, 0, 0);
        legend.setFrame(BlockBorder.NONE);
        renderer.setMaximumBarWidth(.08);
        renderer.setItemMargin(-.7);//as much margin decrease that much bar width increase//
    }
}

