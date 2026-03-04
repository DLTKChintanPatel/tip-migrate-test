package com.tiptech.tipqaservices.service;
import ar.com.fdvs.dj.core.DynamicJasperHelper;
import ar.com.fdvs.dj.core.layout.ClassicLayoutManager;
import ar.com.fdvs.dj.domain.DynamicReport;
import ar.com.fdvs.dj.domain.Style;
import ar.com.fdvs.dj.domain.builders.ColumnBuilder;
import ar.com.fdvs.dj.domain.builders.DynamicReportBuilder;
import ar.com.fdvs.dj.domain.constants.Border;
import ar.com.fdvs.dj.domain.constants.Font;
import ar.com.fdvs.dj.domain.constants.HorizontalTextAlign;
import ar.com.fdvs.dj.domain.constants.VerticalTextAlign;
import ar.com.fdvs.dj.domain.entities.columns.AbstractColumn;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.DynamicReportColumnDTO;
import com.tiptech.tipqaservices.dto.DynamicReportDataDTO;
import com.tiptech.tipqaservices.dto.DynamicReportRequestDTO;
import jakarta.servlet.ServletContext;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.util.JRLoader;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.File;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Service(value = "DynamicReportService")
public class DynamicReportService {

    private static final Logger logger = LogManager.getLogger(com.tiptech.tipqaservices.service.DynamicReportService.class);
    private static final int SEPARATOR_COLUMN_WIDTH = 5;
    
    @Autowired
    private ServletContext servletContext;

    public Pair<JasperReport, Collection> createSubReportForHTMLTable(String htmlTable) {
        try {
            if (htmlTable == null || htmlTable.isEmpty()) {
                return null;
            }
            Document doc = Jsoup.parse(htmlTable);
            Elements tables = doc.select("table");
            if (tables == null || tables.isEmpty()) {
                return null;
            }


            Element table = tables.get(0);
            //Get all rows
            Elements rows = table.select("tr");
            ArrayList<String> columnName = new ArrayList<>();

            // Calculate the actual number of columns by considering colspan attributes
            int numberOfColumn = calculateActualColumnCount(rows);

            Elements colGroup = table.select("colGroup");
            Elements columns = null;
            if (colGroup != null && !colGroup.isEmpty()) {
                columns = table.select("col");
                // If col tags exist, use the maximum of col count and calculated column count
                // to ensure we handle both the defined widths and actual colspan usage
                numberOfColumn = Math.max(columns.size(), numberOfColumn);
            }

            // Adding dummy column names. These will be only used for dynamic column creation. These will not be printed in the report.
            for (int i = 0; i < numberOfColumn; i++) {
                columnName.add("Column" + i);
            }
            columns = (columns != null && !columns.isEmpty()) ? columns : rows.get(0).select("td");

            Pair<List<Double>, Style> columnWidthsAndStyle = getColumnWidthsAndStyle(columns,numberOfColumn);
            List<Double> columnWidths = columnWidthsAndStyle.getLeft();
            Style columnStyles = columnWidthsAndStyle.getRight();
            double tableWidth = columnWidths.stream().mapToInt(Double::intValue).sum();
            DynamicReportBuilder reportBuilder = new DynamicReportBuilder();

            for (int i = 0; i < numberOfColumn; i++  ) {
                AbstractColumn columnBuilder = ColumnBuilder.getNew()
                        .setColumnProperty(columnName.get(i), String.class.getName())
                        .setTitle(columnName.get(i))
                        .setWidth(tableWidth <= 500 ? (int)Math.floor(columnWidths.get(i)) : (int)Math.floor((columnWidths.get(i) * 500) / tableWidth))  // Adjusting width for large tables
                        .setStyle(columnStyles)
                        .setHeaderStyle(columnStyles)
                        .setMarkup("html")
                        .build();
                reportBuilder.addColumn(columnBuilder)
                        .setPrintColumnNames(false); // Do not print dummy column names in the report
            }

            DynamicReport dynamicReport = reportBuilder.build();
            List<Map<String, String>> rowDataList = new ArrayList<>();

            for (Element row : rows) {
                Elements columnList = row.select("th, td");
                Map<String, String> colDataForEachRow = new HashMap<>();
                for (int colId = 0; colId < columnList.size(); colId++) {
                    String cellText = columnList.get(colId).html();
                    colDataForEachRow.put(columnName.get(colId), cellText);
                }
                rowDataList.add(colDataForEachRow);
            }


            Collection collection = new ArrayList<>(rowDataList);
            JasperReport jasperReport = DynamicJasperHelper.generateJasperReport(dynamicReport, new ClassicLayoutManager(), new HashMap<>());
            return new Pair<>(jasperReport, collection);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return null;
        }
    }

    /**
     * Calculate the actual number of columns in the table by considering colspan attributes.
     * Returns the maximum effective column count across all rows.
     */
    private int calculateActualColumnCount(Elements rows) {
        int maxColumns = 0;

        for (Element row : rows) {
            Elements cells = row.select("th, td");
            int rowColumnCount = 0;

            for (Element cell : cells) {
                int colspan = 1;
                if (cell.hasAttr("colspan") && !isNullorEmpty(cell.attr("colspan"))) {
                    try {
                        colspan = Integer.parseInt(cell.attr("colspan"));
                    } catch (NumberFormatException e) {
                        colspan = 1;
                    }
                }
                rowColumnCount += colspan;
            }

            maxColumns = Math.max(maxColumns, rowColumnCount);
        }

        return maxColumns;
    }

    public Pair<List<Double>, Style> getColumnWidthsAndStyle(Elements columns, int numberOfColumns) {

        List<Double> columnWidths = new ArrayList<>();
        Style columnStyles = new Style();
        for (int i = 0; i < numberOfColumns; i++) {
            columnWidths.add((double) 100);
        }

        for (int i = 0; i < columns.size(); i++) {
            Element column = columns.get(i);
            // Extract the style attribute to get width
            String style = column.attr("style");
            String width = "0";
            // Use regex or string operations to extract width value
            if (style.contains("width")) {
                String[] styleParts = style.split(";");
                for (String part : styleParts) {
                    if (part.contains("width")) {
                        width =  part.split(":")[1].trim().replace("pt", "").replace("px", "");
                        break;
                    }
                }
            }
            // Convert width string to numeric value
            double convertedWidth;
            try {
                convertedWidth = Double.parseDouble(width) * 1.33; // pt to pixel conversion
            } catch (NumberFormatException e) {
                convertedWidth = 100;
            }
            if (convertedWidth > 0) {
                columnWidths.set(i, convertedWidth);
             }
        }


        columnStyles.setBorderTop(Border.THIN());
        columnStyles.setBorderBottom(Border.THIN());
        columnStyles.setBorderLeft(Border.THIN());
        columnStyles.setBorderRight(Border.THIN());
        columnStyles.setVerticalTextAlign(VerticalTextAlign.MIDDLE);
        columnStyles.setHorizontalTextAlign(HorizontalTextAlign.CENTER);
        columnStyles.setFont(new Font(10, "SansSerif", false, false, false)); // Defining font for each column

        return new Pair<>(columnWidths, columnStyles);
    }

    public JasperPrint createDynamicTableReport(DynamicReportRequestDTO reportRequest) {
        try {
            if (reportRequest == null || reportRequest.getColumns() == null || reportRequest.getColumns().isEmpty()) {
                return null;
            }

            // Step 1: Load the main report template
            JasperReport mainReport = loadMainReport();
            if (mainReport == null) {
                return null;
            }

            // Step 2: Create dynamic subreport from column definitions
            Pair<JasperReport, Collection<Map<String, Object>>> subreportResult = createDynamicSubreport(reportRequest);
            if (subreportResult == null) {
                return null;
            }

            // Step 3: Set up parameters for main report
            Map<String, Object> parameters = new HashMap<>();
            parameters.put("REPORT_HEADER", reportRequest.getReportHeader() != null ? reportRequest.getReportHeader() : "Dynamic Report");
            parameters.put("REPORT_FOOTER", reportRequest.getReportFooter());
            parameters.put("dynamicSubreport", subreportResult.getLeft());
            parameters.put("ItemDataSource", new JRBeanCollectionDataSource(subreportResult.getRight()));

            // Step 4: Fill and return the main report
            List<Map<String, Object>> mainData = new ArrayList<>();
            mainData.add(new HashMap<>()); // Empty data for main report
            JRBeanCollectionDataSource mainDataSource = new JRBeanCollectionDataSource(mainData);
            JRFileVirtualizer virtualizer = reportService.createVirtualizer();
            try {
                parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
                return JasperFillManager.fillReport(mainReport, parameters, mainDataSource);
            } finally {
                virtualizer.cleanup();
            }
        } catch (Exception e) {
            logger.error(String.format("Error creating dynamic table report: %s", e.getMessage()), e);
            return null;
        }
    }

    private JasperReport loadMainReport() {
        try {
            String webAppContextPath = servletContext.getRealPath("/");
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" +
                    File.separator + "dynamicReport" + File.separator + "dynamicTableReport.jasper";
            
            return (JasperReport) JRLoader.loadObjectFromFile(compiledReportFilePath);
        } catch (Exception e) {
            logger.error(String.format("Error loading main report template: %s", e.getMessage()), e);
            return null;
        }
    }

    private Pair<JasperReport, Collection<Map<String, Object>>> createDynamicSubreport(DynamicReportRequestDTO reportRequest) {
        try {
            List<DynamicReportColumnDTO> columns = reportRequest.getColumns();
            DynamicReportBuilder reportBuilder = new DynamicReportBuilder();
            
            Integer totalBandWidth = reportRequest.getTotalBandWidth() != null ? reportRequest.getTotalBandWidth() : 700;
            calculateColumnWidths(columns, totalBandWidth);

            Style defaultColumnStyle = createDefaultColumnStyle();

            for (int i = 0; i < columns.size(); i++) {
                DynamicReportColumnDTO column = columns.get(i);
                if (column.getVisible() != null && !column.getVisible()) {
                    continue;
                }
                
                HorizontalTextAlign alignment = getAlignment(column.getAlignment());
                Style cellStyle = createCellStyle(defaultColumnStyle, alignment);
                
                // Create the data column with border under header
                AbstractColumn columnBuilder = ColumnBuilder.getNew()
                        .setColumnProperty(column.getFieldName(), getColumnClass(column.getDataType()))
                        .setTitle(column.getColumnHeader())
                        .setWidth(column.getColumnWidth())
                        .setStyle(cellStyle)
                        .setHeaderStyle(createHeaderStyle())
                        .build();
                reportBuilder.addColumn(columnBuilder);
                
                // Add separator column between data columns (except after the last column)
                if (i < columns.size() - 1) {
                    AbstractColumn separatorColumn = ColumnBuilder.getNew()
                            .setColumnProperty("separator_" + i, String.class.getName())
                            .setTitle("") // Empty title
                            .setWidth(SEPARATOR_COLUMN_WIDTH) // Small width for separator
                            .setStyle(defaultColumnStyle)
                            .setHeaderStyle(defaultColumnStyle)
                            .build();
                    reportBuilder.addColumn(separatorColumn);
                }
            }

            DynamicReport dynamicReport = reportBuilder.build();
            Collection<Map<String, Object>> reportData = convertToReportDataWithSeparators(reportRequest.getData(), columns);
            
            JasperReport jasperReport = DynamicJasperHelper.generateJasperReport(dynamicReport, new ClassicLayoutManager(), new HashMap<>());
            return new Pair<>(jasperReport, reportData);
        } catch (Exception e) {
            logger.error(String.format("Error creating dynamic subreport: %s", e.getMessage()), e);
            return null;
        }
    }

    private void calculateColumnWidths(List<DynamicReportColumnDTO> columns, Integer totalBandWidth) {
        List<DynamicReportColumnDTO> columnsWithoutWidth = new ArrayList<>();
        int usedWidth = 0;
        int visibleColumnCount = 0;

        for (DynamicReportColumnDTO column : columns) {
            if (column.getVisible() != null && !column.getVisible()) {
                continue;
            }
            visibleColumnCount++;
            if (column.getColumnWidth() != null && column.getColumnWidth() > 0) {
                usedWidth += column.getColumnWidth();
            } else {
                columnsWithoutWidth.add(column);
            }
        }

        if (!columnsWithoutWidth.isEmpty()) {
            int usableBandWidth = totalBandWidth - SEPARATOR_COLUMN_WIDTH * (visibleColumnCount - 1); // Subtract width for separators between columns
            int remainingWidth = usableBandWidth - usedWidth;
            int autoWidth = remainingWidth / columnsWithoutWidth.size();
            
            if (autoWidth <= 0) {
                // If the remaining width is not enough to distribute evenly among the columns, use the minimum width for all columns
                autoWidth = usableBandWidth / visibleColumnCount;
                for (DynamicReportColumnDTO column : columns) {
                    if (column.getVisible() == null || column.getVisible()) {
                        column.setColumnWidth(autoWidth);
                    }
                }
            } else {
                for (DynamicReportColumnDTO column : columnsWithoutWidth) {
                    column.setColumnWidth(autoWidth);
                }
            }
        }
    }

    private Style createDefaultColumnStyle() {
        Style style = new Style();
        style.setVerticalTextAlign(VerticalTextAlign.MIDDLE);
        style.setHorizontalTextAlign(HorizontalTextAlign.CENTER);
        style.setFont(new Font(10, "SansSerif", false, false, false));
        return style;
    }
    
    private Style createHeaderStyle() {
        Style style = new Style();
        style.setVerticalTextAlign(VerticalTextAlign.MIDDLE);
        style.setHorizontalTextAlign(HorizontalTextAlign.CENTER);
        style.setFont(new Font(10, "SansSerif", true, false, false));
        style.setBorderBottom(Border.PEN_1_POINT()); // Line under data column headers
        return style;
    }

    private Style createCellStyle(Style baseStyle, HorizontalTextAlign alignment) {
        Style cellStyle = new Style();
        cellStyle.setVerticalTextAlign(baseStyle.getVerticalTextAlign());
        cellStyle.setHorizontalTextAlign(alignment);
        cellStyle.setFont(baseStyle.getFont());
        return cellStyle;
    }

    private HorizontalTextAlign getAlignment(String alignment) {
        if (alignment == null) {
            return HorizontalTextAlign.CENTER;
        }
        return switch (alignment.toUpperCase()) {
            case "RIGHT" -> HorizontalTextAlign.RIGHT;
            case "LEFT" -> HorizontalTextAlign.LEFT;
            default -> HorizontalTextAlign.CENTER;
        };
    }

    private String getColumnClass(String dataType) {
        if (dataType == null) {
            return String.class.getName();
        }
        return switch (dataType.toLowerCase()) {
            case "integer", "int" -> Integer.class.getName();
            case "long" -> Long.class.getName();
            case "double" -> Double.class.getName();
            case "boolean" -> Boolean.class.getName();
            case "date" -> Date.class.getName();
            case "bigdecimal" -> BigDecimal.class.getName();
            default -> String.class.getName();
        };
    }
    
    private Collection<Map<String, Object>> convertToReportDataWithSeparators(List<DynamicReportDataDTO> data, List<DynamicReportColumnDTO> columns) {
        Collection<Map<String, Object>> reportData = new ArrayList<>();
        if (data != null) {
            for (DynamicReportDataDTO dataRow : data) {
                if (dataRow.getRowData() != null) {
                    Map<String, Object> rowData = new HashMap<>(dataRow.getRowData());
                    // Add empty values for separator columns
                    for (int i = 0; i < columns.size() - 1; i++) {
                        rowData.put("separator_" + i, "");
                    }
                    reportData.add(rowData);
                }
            }
        }
        return reportData;
    }
}
