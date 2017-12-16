/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package writeandexecute;

import java.awt.Color;
import java.awt.Font;
import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.axis.CategoryAxis;
import org.jfree.chart.labels.StandardCategoryItemLabelGenerator;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.BarRenderer;
import org.jfree.data.category.CategoryDataset;


public class BarChartCustomizer implements JRChartCustomizer
{

	public void customize(JFreeChart chart, JRChart jasperChart)
	{
                CategoryPlot categoryPlot=chart.getCategoryPlot();
                BarRenderer renderer=(BarRenderer)categoryPlot.getRenderer();
                CategoryDataset catDS = categoryPlot.getDataset();
                
                for (int i = 0; i < catDS.getRowCount(); i++) {
                    renderer.setSeriesPaint(catDS.getRowIndex(catDS.getRowKey(i)), Color.decode("#FF5555"));
                }
                //The space between 2 series within a category is controlled by the attribute itemMargin(width of a bar)
                renderer.setItemMargin(-3.5);
                categoryPlot.setRenderer(renderer);
                
                //The space between 2 categories is controlled by the categoryMargin attribute of the CategoryAxis //for the plot 
                CategoryAxis domainAxis = categoryPlot.getDomainAxis();
                domainAxis.setCategoryMargin(0.2f);

                //set distance between bar and value
                renderer.setItemLabelAnchorOffset(0.1);
                //Print value on top of each bar
                renderer.setBaseItemLabelGenerator(new StandardCategoryItemLabelGenerator()); 
                renderer.setBaseItemLabelsVisible(true);
                //Hide list of series
                renderer.setBaseSeriesVisible(false);
                //Reduce the font size of label on top of Bar
                Font font = new Font("Dialog", Font.LAYOUT_LEFT_TO_RIGHT, 6);
                renderer.setBaseItemLabelFont(font); 
                //Reduce the font size of Label in Base
                CategoryAxis axis = categoryPlot.getDomainAxis();
                axis.setTickLabelFont(font);                
	}

}
