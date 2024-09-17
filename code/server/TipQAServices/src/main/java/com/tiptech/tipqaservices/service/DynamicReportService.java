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

            // Adding dummy column names. These will be only used for dynamic column creation. These will not be printed in the report.
            for (int i = 0; i < numberOfColumn; i++) {
                columnName.add("Column" + i);
            }

            DynamicReportBuilder reportBuilder = new DynamicReportBuilder();
            Style rowStyle = new Style();
            rowStyle.setBorderTop(Border.THIN());
            rowStyle.setBorderBottom(Border.THIN());
            rowStyle.setBorderLeft(Border.THIN());
            rowStyle.setBorderRight(Border.THIN());
            rowStyle.setVerticalTextAlign(VerticalTextAlign.MIDDLE);
            rowStyle.setHorizontalTextAlign(HorizontalTextAlign.CENTER);
            rowStyle.setFont(new Font(10, "SansSerif", false, false, false)); // Defining font for each column

            for (String column : columnName) {
                AbstractColumn columnBuilder = ColumnBuilder.getNew()
                        .setColumnProperty(column, String.class.getName())
                        .setTitle(column)
                        .setWidth(650 / numberOfColumn)
                        .setStyle(rowStyle)
                        .setHeaderStyle(rowStyle)
                        .setMarkup("html")
                        .build();
                reportBuilder.addColumn(columnBuilder)
                        .setPrintColumnNames(false); // Do not print dummy column names in the report
            }

            DynamicReport dynamicReport = reportBuilder.build();
            List<Map<String, String>> rowDataList = new ArrayList<>();

            for (Element row : rows) {
                Elements columns = row.select("th, td");
                Map<String, String> colDataForEachRow = new HashMap<>();
                for (int colId = 0; colId < columns.size(); colId++) {
                    String cellText = columns.get(colId).html();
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
}
