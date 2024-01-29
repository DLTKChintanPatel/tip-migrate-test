//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.ViewConfigurationDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.AsBuiltLlInfoDTO;
import com.tiptech.tipqadatamodel.dto.AsBuiltUlInfoDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AsBuiltRptRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRowDataDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.sql.Blob;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import static java.util.Objects.isNull;
import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.codehaus.plexus.util.Base64;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service(value = "ViewConfigurationService")
@Scope("singleton")
public class ViewConfigurationService {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ViewConfigurationDAO viewConfigurationDAO;
    
    @Autowired
    private SnSetupDAO snSetupDAO;
    
    public ViewConfigurationResponseDTO viewConfiguration(ViewConfigurationRequestDTO request) throws Exception{
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, ViewConfigurationRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String partNumber = request.getPartNumber();
        String serialNumber = request.getSerialNumber();
        String workOrder = request.getWorkOrder();
        Boolean isSerialised = request.getIsSerialised();
        String ulLotCode = request.getUlLotCode();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(partNumber)) partNumber = null;
        if ("".equals(serialNumber)) serialNumber = null;
        if ("".equals(workOrder)) workOrder = null;
        Boolean includeNCs = request.getIncludeNCs();
        SnSetup snSetup = snSetupDAO.getSnSetup(businessUnit);
        String snUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();
        String substWorkOrder = snSetup.getSubstWorkOrder();
        String showAllNcViewConfig = snSetup.getShowAllNcViewConfig();
        Boolean showAllNC;
        if ("T".equals(showAllNcViewConfig)){
            showAllNC = true;
        } else {
            showAllNC = false;
        }
        ViewConfigurationResponseDTO response = new ViewConfigurationResponseDTO();
        response.setViewConfigurationList(viewConfigurationDAO.getViewConfig(businessUnit, partNumber, serialNumber, workOrder, substWorkOrder, snUniqueOrSnPn, showAllNC, includeNCs, ulLotCode, isSerialised));
        return response;
    }
//    public static void main(String[] args) {
//        AsBuiltRptRequestDTO dto = new AsBuiltRptRequestDTO();
//        
//        dto.setBusinessUnit("ORA");
//        dto.setPartNumber("401117-1");
//        dto.setSerialNumber("MK0015");
//        dto.setWorkOrder("9.27.19.3");
//        
//        ViewConfigurationService vcs = new ViewConfigurationService();
//        
//        try {
//        
//        ReportResponseDTO res = vcs.getAsBuiltReport(dto);
//        
//        System.out.println(res.getFilename());
//        
//        } catch (Throwable e) {
//            e.printStackTrace();
//        }
//    }
    
    @Transactional
    public ReportResponseDTO getAsBuiltReport(AsBuiltRptRequestDTO req) throws Exception {
        
        ReportResponseDTO response = new ReportResponseDTO();
        
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "asBuiltReport" + File.separator + "asBuiltReport.jasper";
        
        Session session = sessionFactory.getCurrentSession();
        
        //GSetup gSetup = gSetupDAO.getGSetup();
        
        GBusinessUnit gBusUnit = businessUnitDAO.getGBusinessUnit(session, req.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(gBusUnit.getBusinessUnit());
        if ( gBusUnit.getParentBu() != null && !gBusUnit.getBusinessUnit().equals(gBusUnit.getParentBu()) ) {
            buList.add(gBusUnit.getParentBu());
        }
        
        Map parameters = new HashMap();
        
        Blob blob = gBusUnit.getReportHeaderImage();
        byte[] decoded = blob.getBytes(1L, (int)blob.length());
        if(decoded != null){
            InputStream companyLogoStream = new ByteArrayInputStream(decoded);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        
        parameters.put("companyName", gBusUnit.getBusinessName());
        
        String title = "CONFIGURATION MANAGEMENT AS BUILT DETAILS - " + req.getBusinessUnit();
        parameters.put("title", title);
        
        AsBuiltUlInfoDTO ulInfoDTO = viewConfigurationDAO.getAsBuiltReportUlInfo(session, buList, req.getPartNumber(), req.getSerialNumber(), req.getWorkOrder(), req.getLotCode());
        if (ulInfoDTO != null) {
            parameters.put("serialNumber", ulInfoDTO.getUlSerialNumber());
            parameters.put("partNumber", ulInfoDTO.getUlPartNumber());
            parameters.put("partRev", ulInfoDTO.getUlPartRev());
            parameters.put("custSerialNum", ulInfoDTO.getCustSerialNum());
            parameters.put("partDescription", ulInfoDTO.getPartDescription());
            
            List<ReportRowDataDTO> rowDTOs = new ArrayList<>();
            ReportRowDataDTO row;
            
            List<AsBuiltLlInfoDTO> ips = inspectionDAO.getAsBuiltIpInfo(session, ulInfoDTO.getUlPartNumber(), ulInfoDTO.getUlSerialNumber(), buList.get(0));
            
            for (AsBuiltLlInfoDTO ip : ips) {
                row = new ReportRowDataDTO();
                asBuiltRow(row, ip);
                rowDTOs.add(row);
            }
            List<AsBuiltLlInfoDTO> list = new ArrayList<>();
            
            viewConfigurationDAO.getAsBuiltChildren(session, ulInfoDTO.getUlsn(), ulInfoDTO.getUlRev(), buList, list, 0);
            if( !list.isEmpty() ) {
                for (AsBuiltLlInfoDTO ll : list) {
                    row = new ReportRowDataDTO();
                    asBuiltRow(row, ll);
                    rowDTOs.add(row);
                    
                    // get any IP Num Result with date capture or data collection and criteria is 'configuration reportable'
                    ips = inspectionDAO.getAsBuiltIpInfo(session, ll.getPartNumber(), ll.getSerialNumber(), buList.get(0));
                    for (AsBuiltLlInfoDTO ip : ips) {
                        ip.setSerialNumber(ll.getSerialNumber());
                        ip.setPartNumber(ll.getPartNumber());
                        ip.setLevel(ll.getLevel());
                        row = new ReportRowDataDTO();
                        asBuiltRow(row, ip);
                        rowDTOs.add(row);
                    }
                }
            }
            
            parameters.put("llSource", rowDTOs);
        
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            reportService.exportToPdf(jasperPrint, response, ulInfoDTO.getUlsn()+"_"+"As_Built_Report.pdf");
            
        }
        return response;
    }
    
    private void asBuiltRow(ReportRowDataDTO row, AsBuiltLlInfoDTO ll) {
        
        row.setSerialNumber(StringHelper.dupl("   ", ll.getLevel()) + (ll.getSerialNumber() != null ? ll.getSerialNumber() : ""));
        row.setPartNumber(StringHelper.dupl("   ", ll.getLevel()) + (ll.getPartNumber() != null ? ll.getPartNumber() : ""));
        row.setCritCode(ll.getCritCode() != null ? ll.getCritCode() : "");
        row.setPartDescription(ll.getDescription() != null ? ll.getDescription() : "");
        row.setRefDesignator(ll.getRefDesignator() != null ? ll.getRefDesignator() : "");
        row.setDesignRev(ll.getDesignRevision() != null ? ll.getDesignRevision() : "");
        row.setBuildRev(ll.getPartRevision() != null ? ll.getPartRevision() : "");
        row.setDataCapture(ll.getCapture() != null ? ll.getCapture() : "");
        
    }
}
