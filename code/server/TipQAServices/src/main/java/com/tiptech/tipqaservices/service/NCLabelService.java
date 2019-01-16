// LINT_TAG 2F32E5F2073E736AF6D96D0A7DDCD8C956AF985CB24BDF358688B86DF7762AAD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import net.sf.jasperreports.engine.JRException;
//import net.sf.jasperreports.engine.JasperCompileManager;

//public class NCLabelService {
//
//    public static void main(String[] args) {
//        String sourceFileName = "F://TipGit//NCLabel//server//TipQABase//TipQAWeb//src//main//webapp//WEB-INF//reports//ncLabelReport//NCLabelReport.jrxml";
//        System.out.println("Compiling Report Design ...");
//        try {
//            JasperCompileManager.compileReportToFile(sourceFileName);
//        } catch (JRException e) {
//            e.printStackTrace();
//        }
//        System.out.println("Done compiling!!! ...");
//    }
//}

/**
 *
 * @author CSD5595
 */
//@Service(value = "NCLabelService")
//@Scope("singleton")
//public class NCLabelService {
//
//    @Autowired
//    private ServletContext context;
//
//    @Autowired
//    private ReportService reportService;
//
//    public ReportResponseDTO generateNCLabelReport(NCLabelRequestDTO request) throws JRException, IOException, Exception {
//        
//        ReportResponseDTO response = new ReportResponseDTO();
//        String webAppContextPath = context.getRealPath("");
//        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "ncLabelReport" + File.separator + "NCLabelReport.jasper";
//        response = this.fillNCLabelReport(compiledReportFilePath, request);
//        return response;
//    }
//
//    public ReportResponseDTO fillNCLabelReport(String compiledReportFilePath, NCLabelRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
// 
////NC Daily Activity Data      
//        List<NCLabel> test = new ArrayList<>();
//
//        JRBeanCollectionDataSource ncLabelDataSource = new JRBeanCollectionDataSource(test);
//
//        NCLabel ncLabel = new NCLabel();
//        ncLabel.setNcNumber("58");
//        ncLabel.setAuthor("naveen");
//        ncLabel.setDate("12012019");
//        ncLabel.setNcQty("2456");
//        ncLabel.setWoNumber("541");
//        ncLabel.setPartNumber("engine");
//        ncLabel.setRevision("engine");
//        ncLabel.setDefectLocation("hyderabad");
//        ncLabel.setBusinessUnits("ORA");
//        ncLabel.setDescription("bad replacemenmt");
////        test.add(ncLabel);
//
//        Map parameters = new HashMap();
//        parameters.put("reportHeader", "Sample Report");
//        long start = System.currentTimeMillis();
//        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
//        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
//        ReportResponseDTO response = new ReportResponseDTO();
//        reportService.exportToPdf(jasperPrint, response, "NCLabel.pdf");
//
//        return response;
// 
//    }
//    
//
//}

