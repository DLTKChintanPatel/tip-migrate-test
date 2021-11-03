// LINT_TAG D4E713F4FB8F24D3EF12D4ED3511BE2B0B842EA9701D8DD1C9915704AC15FE25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.util;

import com.tiptech.tipqaservices.dto.GanttChartDataDTO;
import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFillDataset;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.GanttRenderer;

import java.awt.*;
import java.util.ArrayList;
import java.util.List;

public class GanttChartCustomizer implements JRChartCustomizer
{
    public void customize(JFreeChart chart, JRChart jasperChart)
    {
        JRFillDataset reportProperties = (JRFillDataset) (jasperChart.getParentProperties());
        List <GanttChartDataDTO> taskList = (ArrayList)((JRBeanCollectionDataSource) reportProperties
                .getParameterValue("taskData")).getData();

        //Here we got the JFreeChart object  and we can modify it as we like
        CategoryPlot plot = (CategoryPlot) chart.getPlot();
        plot.setRenderer(new GanttChartRenderer(taskList));
        GanttRenderer renderer = (GanttRenderer) plot.getRenderer();
        renderer.setShadowVisible(false);
        renderer.setIncompletePaint(Color.decode("#E8EBF5"));
        renderer.setCompletePaint(Color.decode("#000000"));
        renderer.setMaximumBarWidth(.08);
        renderer.setMinimumBarLength(1);
        renderer.setItemMargin(-.7);//as much margin decrease that much bar width increase//
    }
}