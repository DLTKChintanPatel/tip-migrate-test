// LINT_TAG 181ABAF3B2254776729D6DA5AEA830419BC1217CA67995001498CC3D7F513B9B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.util;

import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.GanttRenderer;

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
        renderer.setIncompletePaint(Color.decode("#69bdd2"));
        renderer.setCompletePaint(Color.decode("#1979a9"));
        renderer.setBaseSeriesVisibleInLegend(false);
//        renderer.setSeriesItemLabelsVisible(0, true);
    }
}

