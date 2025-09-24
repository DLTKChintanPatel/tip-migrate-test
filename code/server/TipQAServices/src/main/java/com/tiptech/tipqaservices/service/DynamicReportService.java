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
import net.sf.jasperreports.engine.JasperReport;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service(value = "DynamicReportService")
public class DynamicReportService {

    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaservices.service.DynamicReportService.class);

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
            int numberOfColumn = rows.get(0).select("th, td").size();
            Elements colGroup = table.select("colGroup");
            Elements columns = null;
            if (colGroup != null && !colGroup.isEmpty()) {
                 columns = table.select("col");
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
}
