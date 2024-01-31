// LINT_TAG 71337C820999E8594902B8FC1605666109E6E065B980F5C257C83AC197A5D953
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqaservices.dto.GanttChartDataDTO;
import org.jfree.chart.renderer.category.GanttRenderer;

import java.awt.Paint;
import java.awt.Color;
import java.util.List;

public class GanttChartRenderer extends GanttRenderer {
    private final List<GanttChartDataDTO> taskList;

    public GanttChartRenderer(List<GanttChartDataDTO> taskList) {
        super();
        this.taskList = taskList;
    }

    @Override
    public Paint getItemPaint(int row, int column) {
        return Color.decode(this.taskList.get(column).getColor());
    }
}
