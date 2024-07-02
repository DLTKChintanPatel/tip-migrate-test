package com.tiptech.tipqaservices.service;
import ar.com.fdvs.dj.core.DynamicJasperHelper;
import ar.com.fdvs.dj.core.layout.ClassicLayoutManager;
import ar.com.fdvs.dj.domain.DynamicReport;
import ar.com.fdvs.dj.domain.Style;
import ar.com.fdvs.dj.domain.builders.ColumnBuilder;
import ar.com.fdvs.dj.domain.builders.DynamicReportBuilder;
import ar.com.fdvs.dj.domain.constants.Border;
import ar.com.fdvs.dj.domain.entities.columns.AbstractColumn;
import net.sf.jasperreports.engine.JRDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRMapCollectionDataSource;
import net.sf.jasperreports.view.JasperViewer;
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

    public JasperPrint createSubReportForHTMLTable(String htmlTable) throws Exception {
        if (htmlTable == null || htmlTable.isEmpty()) {
            return null;
        }
        try {
            Document doc = Jsoup.parse(htmlTable);
            Elements tables = doc.select("table");
            if (tables == null || tables.isEmpty()) {
                return null;
            }
            // Get first table ignore others
            Element table = tables.get(0);
            //Get all rows
            Elements rows = table.select("tr");
            ArrayList<String> columnName = new ArrayList<>();
            Elements headerRow = rows.get(0).select("th, td");

            for (Element header : headerRow) {
                columnName.add(header.text().replace("\"", "'"));
            }

            DynamicReportBuilder reportBuilder = new DynamicReportBuilder();

            Style rowStyle = new Style();
            rowStyle.setBorderTop(Border.THIN());
            rowStyle.setBorderBottom(Border.THIN());
            rowStyle.setBorderLeft(Border.THIN());
            rowStyle.setBorderRight(Border.THIN());

            for (String column : columnName) {
                AbstractColumn columnBuilder = ColumnBuilder.getNew()
                        .setColumnProperty(column, String.class.getName())
                        .setTitle(column)
                        .setWidth(100)
                        .setStyle(rowStyle)
                        .setHeaderStyle(rowStyle)
                        .build();
                reportBuilder.addColumn(columnBuilder);
            }

            DynamicReport dynamicReport = reportBuilder.build();

            List<Map<String, String>> dataList = new ArrayList<>();

            for (int i = 1; i < rows.size(); i++) {
                Elements columns = rows.get(i).select("td");
                Map<String, String> data = new HashMap<>();
                for (int j = 0; j < columns.size(); j++) {
                    data.put(columnName.get(j), columns.get(j).text().replace("\"", "'"));
                }
                dataList.add(data);
            }

            Collection collection = new ArrayList<>(dataList);

            JRDataSource dataSource = new JRMapCollectionDataSource(collection);
            JasperReport jasperReport = DynamicJasperHelper.generateJasperReport(dynamicReport, new ClassicLayoutManager(), new HashMap<>());
            JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, new HashMap<>(), dataSource);
            JasperViewer.viewReport(jasperPrint);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
}
