package com.tiptech.tipqaservices.util;

import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.axis.CategoryAxis;
import org.jfree.chart.labels.StandardCategoryItemLabelGenerator;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.BarRenderer;

import java.awt.*;
import java.util.ArrayList;
import java.util.List;


public class NcParetoBarChartCustomizer implements JRChartCustomizer {
    public void customize(JFreeChart chart, JRChart jasperChart)
    {
        CategoryPlot categoryPlot=chart.getCategoryPlot();
        BarRenderer renderer=(BarRenderer)categoryPlot.getRenderer();
        //The space between 2 series within a category is controlled by the attribute itemMargin(width of a bar)
        renderer.setItemMargin(-3.5);
        categoryPlot.setRenderer(renderer);
        renderer.setMaximumBarWidth(0.02);
        //The space between 2 categories is controlled by the categoryMargin attribute of the CategoryAxis //for the plot
        CategoryAxis domainAxis = categoryPlot.getDomainAxis();
        /*if(categoryPlot.getCategories().size() == 30) {
            domainAxis.setCategoryMargin(-1.5f);
        } else */if(categoryPlot.getCategories().size() == 3) {
            domainAxis.setCategoryMargin(-2f);
        } else if(categoryPlot.getCategories().size() == 4) {
            domainAxis.setCategoryMargin(-2.35f);
        } else if(categoryPlot.getCategories().size() >= 5 && categoryPlot.getCategories().size() <= 20) {
            domainAxis.setCategoryMargin(-3.0f-((float) (categoryPlot.getCategories().size()-5)/2));
        }
        //set distance between bar and value
        renderer.setItemLabelAnchorOffset(0.1);
        //set distance between bar and value
        renderer.setItemLabelAnchorOffset(0.1);
        //Print value on top of each bar
        renderer.setBaseItemLabelGenerator(new StandardCategoryItemLabelGenerator());
        renderer.setBaseItemLabelsVisible(true);

//      Reduce the font size of label on top of Bar
        Font font = new Font("Dialog", Font.LAYOUT_LEFT_TO_RIGHT, 6);
        renderer.setBaseItemLabelFont(font);
//      Reduce the font size of Label in Base
        CategoryAxis axis = categoryPlot.getDomainAxis();
        axis.setTickLabelFont(font);
        axis.setMaximumCategoryLabelLines(3);
        axis.setMaximumCategoryLabelWidthRatio(0.12f);
    }
}
