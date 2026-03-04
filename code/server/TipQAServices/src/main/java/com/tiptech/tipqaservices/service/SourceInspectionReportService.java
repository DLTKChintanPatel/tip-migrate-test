// LINT_TAG 55B59C73367A299A514E3842A8ACE324CB22AA0EB1CE62B809E781FF3DF1DB44
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.CriteriaDetailReportDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;
import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.commons.codec.binary.Base64;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */

@Service(value = "SourceInspectionReportService")
@Scope("singleton")
public class SourceInspectionReportService {
    
    final static Logger logger = LogManager.getLogger(SourceInspectionReportService.class);
    
    @Autowired
    private RiRecordDAO riRecordDAO;
    
    @Autowired
    private RiSetupDAO riSetupDAO;
    
    @Autowired
    private SourceInspectionService sourceInspectionService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ReportService reportService;
    
        
   public ReportResponseDTO generateAuditProcessReport(SiIdentificationRequestDTO request) throws IllegalArgumentException, IllegalAccessException, Exception{
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"siProcessReport"+ File.separator + "siProcessReport.jasper";
        response = this.fillJasperReport(compiledReportFilePath, request);
        return response; 
   }
   
   private ReportResponseDTO fillJasperReport(String compiledReportFilePath, SiIdentificationRequestDTO request) throws UnsupportedEncodingException, IOException, IllegalArgumentException, IllegalAccessException, Exception{
        ReportResponseDTO response = new ReportResponseDTO();
        RiRecord riRecord = riRecordDAO.getSiRecordByRisn(request.getRisn(), request.getBusinessUnit(), null);

        String webAppContextPath = context.getRealPath("");
        String filePath = webAppContextPath + File.separator+"WEB-INF"+ File.separator+"reports"+File.separator+"siProcessReport"+File.separator + "siProcessReport.properties";
        Map<String,String> languageMap = reportService.getProcessReportProperties(filePath);
        
        //SI Identification Data
        ArrayList<LabelValuePairDTO> identificationData = new ArrayList<>();
        fillIdentificationData(identificationData, riRecord, languageMap);
        JRBeanCollectionDataSource inspectionDataSource = new JRBeanCollectionDataSource(identificationData);
        
        //SI grid Data
        ArrayList<CriteriaDetailReportDTO> inspectionRows = new ArrayList<>();
        fillSourceInspectionRows(inspectionRows, riRecord, languageMap);
        JRBeanCollectionDataSource inspectionRowsDataSource = new JRBeanCollectionDataSource(inspectionRows);
                   
        //SI Result Data
        ArrayList<LabelValuePairDTO> resultData = new ArrayList<>();
        fillSourceInspectionResultData(resultData, riRecord, languageMap);
        JRBeanCollectionDataSource inspectionResultDataSource = new JRBeanCollectionDataSource(resultData);
//        
        HashMap parameters = new HashMap();
        byte[] companyLogo = userInfo.getReportHeaderImage();
        byte dearr[] = Base64.decodeBase64(companyLogo);
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("reportHeader", "Source Inspection Process Report");
        
        parameters.put("receiverNumber", riRecord.getReceiverNum());
        parameters.put("businessUnit", riRecord.getBusinessUnit());
        parameters.put("status", riRecord.getInspStatus());

        parameters.put("identificationDataSource", inspectionDataSource);
        parameters.put("inspectionRowsDataSource", inspectionRowsDataSource);
        parameters.put("inspectionResultDataSource", inspectionResultDataSource);
        
               
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            reportService.exportToPdf(jasperPrint, response, riRecord.getRisn()+"_"+"SI_Proces_Report.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
   
    private void fillIdentificationData(List<LabelValuePairDTO> headerContents, RiRecord riRecord, Map<String, String> languageMap) throws IllegalArgumentException, IllegalAccessException {
//        Field[] fields = AmRecord.class.getDeclaredFields();
//        System.out.println(fields[0].getName()+" : " + fields[0].get(amRecord));

        if(!isNullorEmpty(riRecord.getWhoModified())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("whoModified"), riRecord.getWhoModified()));
        }
        if(!isNull(riRecord.getDateModified())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("dateModified"), riRecord.getDateModified().toString()));
        }
        if(!isNullorEmpty(riRecord.getSupplier())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("supplier"), riRecord.getSupplier()));
        }        
        if(!isNullorEmpty(riRecord.getPoNumber())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("poNumber"), riRecord.getPoNumber()));
        }       
        if(!isNullorEmpty(riRecord.getReceiverNum())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("receiverNum"), riRecord.getReceiverNum()));
        }
        if(!isNull(riRecord.getLotQty())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("lotQty"), String.valueOf(riRecord.getLotQty())));
        }
        if(!isNullorEmpty(riRecord.getCommRefNum())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("commRefNum"), riRecord.getCommRefNum()));
        }
        if(!isNullorEmpty(riRecord.getPartGroup())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("partGroup"), riRecord.getPartGroup()));
        }        
    }
   
    
    private void fillSourceInspectionRows(List<CriteriaDetailReportDTO> criteriaRows, RiRecord riRecord, Map<String, String> languageMap) throws Exception{
        RiSetup siConfig = riSetupDAO.getSiConfig(riRecord.getBusinessUnit());
        SiIdentificationRequestDTO requestDto = new SiIdentificationRequestDTO();
        SiIdentificationResponseDTO responseDto = new SiIdentificationResponseDTO();
        requestDto.setLotQty(riRecord.getLotQty().intValue());
        requestDto.setBusinessUnit(riRecord.getBusinessUnit());
        requestDto.setRisn(riRecord.getRisn());
        responseDto = sourceInspectionService.getInspectionRecord(responseDto, requestDto, siConfig);
        if(!isNull(responseDto)){
            for( SourceInspectionCriteriaDTO criteria: responseDto.getSiCriteriaDTO()){
                CriteriaDetailReportDTO criteriaDetailReportRow = new CriteriaDetailReportDTO();
                if(!isNull(criteria.getAttachmentGrp()) && (criteria.getAttachmentGrp() > 0)){
                    criteriaDetailReportRow.setAttachmentNames1(reportService.getAttachmentFileNameList(criteria.getAttachmentGrp(), criteria.getBusinessUnit(), "A", "RI"));
                }
                if(!isNull(criteria.getResultAttachmentGrp()) && (criteria.getResultAttachmentGrp() > 0)){
                   criteriaDetailReportRow.setAttachmentNames2(reportService.getAttachmentFileNameList(criteria.getResultAttachmentGrp(), criteria.getBusinessUnit(), "A", "RI"));
                }
                if(!isNull(criteria.getInstMtsn()) &&  criteria.getInstMtsn() != 0){
                    MemoRequestDTO memoRequest = new MemoRequestDTO();
                    memoRequest.setMtsn(criteria.getInstMtsn());
                    memoRequest.setrStatus("A");
                    memoRequest.setModuleType("RI");
                    memoRequest.setBusinessUnit(criteria.getBusinessUnit());
                    MemoResponseDTO memoResponse = new MemoResponseDTO();
                    memoResponse = memoService.getMemoText(memoRequest, memoRequest.getBusinessUnit());
                    criteriaDetailReportRow.setDescriptionText1(memoResponse.getText());
                }
                if( !isNull(criteria.getResultMtsn()) && criteria.getResultMtsn() != 0){
                    MemoRequestDTO memoRequest = new MemoRequestDTO();
                    memoRequest.setrStatus("A");
                    memoRequest.setModuleType("RI");
                    memoRequest.setMtsn(criteria.getResultMtsn());
                    memoRequest.setBusinessUnit(criteria.getBusinessUnit());
                    MemoResponseDTO memoResponse = new MemoResponseDTO();
                    memoResponse = memoService.getMemoText(memoRequest, memoRequest.getBusinessUnit());
                    criteriaDetailReportRow.setDescriptionText2(memoResponse.getText());
                }
                
                List<LabelValuePairDTO> criteriaContents = new ArrayList<>();
                if(!isNullorEmpty(criteria.getCritCode())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("critCode"), criteria.getCritCode()));
                }
                if(!isNullorEmpty(criteria.getCritDesc())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("critDesc"), criteria.getCritDesc()));
                }
                if(!isNullorEmpty(criteria.getSerialNumber())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("serialNumber"), criteria.getSerialNumber()));
                }
                if(!isNull(criteria.getMeasure())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("measure"), String.valueOf(criteria.getMeasure())));
                }
                if(!isNullorEmpty(criteria.getAttribute())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("attribute"), criteria.getAttribute()));
                }
                if(!isNull(criteria.getTarget())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("target"), String.valueOf(criteria.getTarget())));
                }
                if(!isNull(criteria.getSampleSize())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("sampleSize"), String.valueOf(criteria.getSampleSize())));
                }
                if(!isNull(criteria.getPassQty())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("passQty"), String.valueOf(criteria.getPassQty())));
                }
                if(!isNull(criteria.getFailQty())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("failQty"), String.valueOf(criteria.getFailQty())));
                }
                if(!isNullorEmpty(criteria.getCritStatus())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("critStatus"), criteria.getCritStatus()));
                }
                if(!isNullorEmpty(criteria.getDefectCode())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("defectCode"), criteria.getDefectCode()));
                }         
                if(!isNullorEmpty(criteria.getPiece())){
                    criteriaContents.add(new LabelValuePairDTO(languageMap.get("piece"), criteria.getPiece()));
                }   
                criteriaDetailReportRow.setCriteriaDetail(criteriaContents);
                criteriaRows.add(criteriaDetailReportRow);
            }
        }
    }
    
    private void fillSourceInspectionResultData(List<LabelValuePairDTO> resultData, RiRecord riRecord, Map<String, String> languageMap){
        if(!isNull(riRecord.getLotQty())){
            resultData.add(new LabelValuePairDTO(languageMap.get("lotQty"), String.valueOf(riRecord.getLotQty())));
        }  
        if(!isNull(riRecord.getDateInsp())){
            resultData.add(new LabelValuePairDTO(languageMap.get("dateInsp"), riRecord.getDateInsp().toString()));
        }  
        if(!isNull(riRecord.getQtyOpen())){
            resultData.add(new LabelValuePairDTO(languageMap.get("qtyOpen"), riRecord.getQtyOpen().toString()));
        }  
        if(!isNull(riRecord.getDateCompleted())){
            resultData.add(new LabelValuePairDTO(languageMap.get("dateCompleted"), riRecord.getDateCompleted().toString()));
        } 
        if(!isNull(riRecord.getQtyRejected())){
            resultData.add(new LabelValuePairDTO(languageMap.get("qtyRejected"), String.valueOf(riRecord.getQtyRejected())));
        } 
        if(!isNullorEmpty(riRecord.getInspBy())){
            resultData.add(new LabelValuePairDTO(languageMap.get("inspBy"), String.valueOf(riRecord.getInspBy())));
        }
    }
    
    
}
