// LINT_TAG 69D73EB5AFB27DCF0CB5751C3707C4B4F5C677B1811C5A4B8D5B2CBF6D062017
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.GanttChartDataDTO;
import net.sf.jasperreports.engine.JRChart;
import net.sf.jasperreports.engine.JRChartCustomizer;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFillDataset;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.block.BlockBorder;
import org.jfree.chart.block.BlockContainer;
import org.jfree.chart.block.LabelBlock;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.renderer.category.GanttRenderer;
import org.jfree.chart.title.LegendTitle;
import org.jfree.data.category.CategoryDataset;
import org.jfree.data.gantt.Task;
import org.jfree.data.gantt.TaskSeries;
import org.jfree.data.gantt.TaskSeriesCollection;
import org.jfree.ui.RectangleEdge;

import java.awt.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;


public class GanttChartCustomizer implements JRChartCustomizer
{
    public void customize(JFreeChart chart, JRChart jasperChart)
    {
        //Here we got the JFreeChart object  and we can modify it as we like
        CategoryPlot plot = (CategoryPlot) chart.getPlot();
        //Cast to GanttRenderer
        GanttRenderer renderer = (GanttRenderer) plot.getRenderer();

        CategoryDataset data = plot.getDataset();
        JRFillDataset reportProperties = (JRFillDataset) (jasperChart.getParentProperties());
        List<GanttChartDataDTO> taskList = (ArrayList)((JRBeanCollectionDataSource) reportProperties
            .getParameterValue("taskData")).getData();

        Map<String, String> seriesAndColorMap = getSeriesAndColorMap(
                (List) reportProperties.getParameterValue("seriesNamesWithColors"));
        Map<String, List<GanttChartDataDTO>> taskListMap = createTaskiListMapBasedOnColor(taskList, seriesAndColorMap);

        for (int i = 0; i < data.getRowCount(); i++) {
            updateSeries(((TaskSeriesCollection) data).getSeries(data.getRowKey(i)), taskListMap.get(data.getRowKey(i)));
        }

        //Set colors as desired.

        List<TaskSeries> seriesList = data.getRowKeys();
        seriesList.stream()
                .map(series -> (String) series.getKey())
                .collect(Collectors.toList())
                .forEach( seriesName ->
                renderer.setSeriesPaint(data.getRowIndex(seriesName),
                        Color.decode(seriesAndColorMap.get(seriesName))
                )
        );

        renderer.setIncompletePaint(Color.decode("#E8EBF5"));
        renderer.setCompletePaint(Color.decode("#000000"));

        LegendTitle legend = chart.getLegend();
        BlockContainer legendItems = legend.getItemContainer();
        BlockContainer legendWrapper = new BlockContainer();
        LabelBlock label = new LabelBlock(PropertyUtil.getString("SCHEDULE_STATUS"));
        label.setPadding(0,0,0,10);
        legend.setPadding(5,5,5,5);
        legendWrapper.add(label, RectangleEdge.LEFT);
        legendWrapper.add(legendItems, RectangleEdge.RIGHT);
        legend.setWrapper(legendWrapper);
        legend.setBorder(5, 5, 5, 5);
        legend.setFrame(new BlockBorder(Color.black));
        renderer.setMaximumBarWidth(.08);
        renderer.setMinimumBarLength(1);
        renderer.setItemMargin(-.7);//as much margin decrease that much bar width increase//
    }

    private Map<String, String> getSeriesAndColorMap(List<String> seriesNamesWithColors){
        Map<String, String> seriesAndColorMap = new HashMap<>();
        if(seriesNamesWithColors != null && !seriesNamesWithColors.isEmpty()){
            seriesNamesWithColors
                    .forEach(element -> seriesAndColorMap.put(element.split(";")[0], element.split(";")[1]));
        }
        else{
            seriesAndColorMap.put("Planned", "#3693F8");
        }
        seriesAndColorMap.put("Completed", "#000000");
        return seriesAndColorMap;
    }

    private Map<String, List<GanttChartDataDTO>> createTaskiListMapBasedOnColor(
            List<GanttChartDataDTO> taskList, Map<String, String> seriesAndColorMap){
        Map<String, List<GanttChartDataDTO>> taskListMap = new HashMap<>();
        if(!seriesAndColorMap.isEmpty()){
            seriesAndColorMap.entrySet()
                    .forEach(mapping -> taskListMap.put(mapping.getKey(), getTasksForSpecificSeries(taskList, mapping.getValue())));
        }else{
            taskListMap.put("Planned", taskList);
        }

        return taskListMap;
    }

    private List<GanttChartDataDTO> getTasksForSpecificSeries(List<GanttChartDataDTO> taskList, String color){
        return taskList.stream().filter(x -> color.equals(x.getColor())).collect(Collectors.toList());
    }

    private void updateSeries(TaskSeries series, List<GanttChartDataDTO> taskListOfCurrentSeries){
        if (!"Completed".equals(series.getKey())) {
            List<Task> taskList = new ArrayList<>();
            taskList.addAll(series.getTasks());
            for(Task task: taskList){
                if (taskListOfCurrentSeries.stream().filter(correctTask -> correctTask.getTask().equals(task.getDescription())).collect(Collectors.toList()).isEmpty()) {
                    series.remove(task);
                }
            }
        }
    }
}

