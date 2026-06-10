// LINT_TAG E981E6B238C810F798F7B4FD6BA4FDA6B261364BF3EC6B8FA788364950535B0A
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmRecordGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.GVendorResultDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.PartStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintHandlingDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.Clob;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.StringUtils;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Aspect
public class LoggingAspect {
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    TransactionLogService transactionLogService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.Loggable)")
    public Object loggingControllerAdviceAroundLoggable(ProceedingJoinPoint joinPoint) throws Throwable {
        
        System.out.println("####### loggingControllerAdviceAroundLoggable() start ####### ");
        
        System.out.println("####### target method : " + joinPoint.getSignature().getName());
        System.out.println("####### target class : " + joinPoint.getTarget().toString());
        System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
	
        long startTime = System.currentTimeMillis();
        Timestamp ts = new Timestamp(startTime);
        System.out.println("####### " + joinPoint.getSignature().getName() + " started at : "+ ts.toString());
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        long endTime = System.currentTimeMillis();
        Timestamp es = new Timestamp(endTime);
        System.out.println("####### " + joinPoint.getSignature().getName() + " ended at : "+ es.toString());
        System.out.println("####### " + joinPoint.getSignature().getName() + " Total time the request took is : "+ ((endTime-startTime)/1000) + " seconds");
        
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {
            String request = ((joinPoint.getArgs().length > 0) ? joinPoint.getArgs()[0].toString() : "");
            String response = (Objects.isNull(result) ? "" : result.toString());
            GTransactLog transactLog = new GTransactLog();
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());

            Clob clob;
            clob = new javax.sql.rowset.serial.SerialClob(request.toCharArray());
            transactLog.setRequest(clob);
            clob = new javax.sql.rowset.serial.SerialClob(response.toCharArray());
            transactLog.setResponse(clob);
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableAttachment)")
    public Object loggingControllerAdviceAroundLoggableAttachment(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        
        AttachmentRequestDTO attachmentRequestInfo = new AttachmentRequestDTO();
        BeanUtils.copyProperties(attachmentRequestInfo, joinPoint.getArgs()[0]);
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier())) && 
                attachmentRequestInfo.getAttachmentGrp() > 0) {
            GTransactLog transactLog = new GTransactLog();   
        
            List<AttachmentResponseDTO> attachmentResult = (ArrayList) result;
             
            if (!attachmentResult.isEmpty()) {
                AttachmentResponseDTO attachmentResultInfo = attachmentResult.get(0);
            
                transactLog.setTransactDate(dateUtils.getDateTime());
                transactLog.setLoginId(userInfo.getLoginId());
                transactLog.setBusinessUnit(userInfo.getBusinessUnit());
                transactLog.setEventType("Attachment View");
                transactLog.setConnectionIp(httpRequest.getRemoteAddr());
                transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
                transactLog.setModuleType(attachmentRequestInfo.getModuleType());
                transactLog.setFilename(attachmentResultInfo.getFilename());
                transactLog.setAtSn(attachmentResultInfo.getAtSn());
                transactLog.setAttachmentGrp(attachmentResultInfo.getAttachmentGrp());
                transactLog.setProprietary(attachmentResultInfo.getProprietary());            
            
                transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
                transactionLogService.processTransactionLog(transactLog);
            }
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableAccess)")
    public Object loggingControllerAdviceAroundLoggableAccess(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {
            GTransactLog transactLog = new GTransactLog();
            
            UserLoginRequestDTO loginRequestInfo = new UserLoginRequestDTO();
            BeanUtils.copyProperties(loginRequestInfo, joinPoint.getArgs()[0]);   
        
            UserLoginResponseDTO loginResultInfo = new UserLoginResponseDTO();
            BeanUtils.copyProperties(loginResultInfo, result);
            
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(loginRequestInfo.getLoginId());
            
            if (("login".equals(joinPoint.getSignature().getName()) || "sqmLogin".equals(joinPoint.getSignature().getName())) && loginResultInfo.getMessage() != null) {
                transactLog.setEventType("Failed Login");    
            } else {
                transactLog.setBusinessUnit(userInfo.getBusinessUnit());
                transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
                transactLog.setModuleType("Home");
                
                if ("login".equals(joinPoint.getSignature().getName()) || "sqmLogin".equals(joinPoint.getSignature().getName())) {
                    transactLog.setEventType("Login");
                    transactLog.setForm("Dashboard");
                } else {
                    transactLog.setEventType("Logout");
                }
            }
            
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableList)")
    public Object loggingControllerAdviceAroundLoggableList(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {      
        
            GTransactLog transactLog = new GTransactLog();
            switch(joinPoint.getSignature().getName()) {
                case "queryAuditList":
                    transactLog.setModuleType("AM");
                    break;
                case "queryCAList":
                    transactLog.setModuleType("CA");
                    break; 
                case "queryListCh":
                    transactLog.setModuleType("CH");
                    break; 
                case "getDmDocumentList":
                    transactLog.setModuleType("DM");
                    break; 
                case "queryIPInspectList":
                    transactLog.setModuleType("IP");
                    break; 
                case "queryListNc":
                    transactLog.setModuleType("NC");
                    break; 
                case "querySiList":
                    transactLog.setModuleType("SI");
                    break;  
                case "getSupplierList":
                    transactLog.setModuleType("SR");
                    break; 
                case "getPurchasingDetailList":
                    transactLog.setModuleType("PD");
                    break; 
                case "viewResult":
                    transactLog.setModuleType("VMR");
                    break;    
                default:
                    break;
            }
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setEventType("Form View");
            transactLog.setForm("List");
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen)")
    public Object loggingControllerAdviceAroundLoggableProcessScreen(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {      
        
            GTransactLog transactLog = new GTransactLog();
            switch(joinPoint.getSignature().getName()) {
                case "getAuditIdentification":
                    transactLog = populateAmIdentData(transactLog, result);
                    break;
                case "getAuditResult":
                    transactLog = populateAmResultData(transactLog, result);
                    break;
                case "getCA":
                    transactLog = populateCaData(transactLog, result);
                    break;
                case "getChRecord":
                    transactLog = populateChData(transactLog, result);
                    break;  
                case "getDmRecord":
                    transactLog = populateDmData(transactLog, result);
                    break;     
                case "getIPInspectDetail":
                    transactLog = populateIpData(transactLog, result);
                    break;    
                case "getNcRecord":
                    transactLog = populateNcData(transactLog, result);
                    break;
                case "getInspectionRecord":
                    transactLog = populateSiData(transactLog, result);
                    break;  
                case "getPurchasingDetail":
                    transactLog = populatePurchasingDetailData(transactLog, result);
                    break;    
                case "getGVendor":
                    transactLog = populateSrVendorData(transactLog, result, joinPoint.getSignature().getName());
                    break;  
                case "getSiteDetails":
                    transactLog = populateSrVendorSiteData(transactLog, joinPoint.getArgs()[0]);
                    break;   
                case "getRatingHistory":
                    transactLog = populateSrRatingHistoryData(transactLog, joinPoint.getArgs()[0]);
                    break;   
                case "getSurveyRecord":
                    transactLog = populateSrSurveyResultsData(transactLog, joinPoint.getArgs()[0]);
                    break;    
                case "getQualitativeAnalysisData":
                    transactLog = populateSrQualitativeData(transactLog, joinPoint.getArgs()[0]);
                    break;   
                case "supplierProcessCapabilityList":
                case "getCurrentRating": 
                case "getSupplierStatusList":
                case "getSupplierPartCertificationList":    
                    transactLog = populateSrBaseVendorData(transactLog, joinPoint.getArgs()[0], joinPoint.getSignature().getName());
                    break; 
                case "getReportSetupRecord":
                    transactLog = populateSrReportSetupData(transactLog, joinPoint.getArgs()[0]);
                    break; 
                case "supplierRecoveryList":
                    transactLog = populateSrSupplierRecoveryData(transactLog, joinPoint.getArgs()[0]);
                    break;                     
                case "getPartStatusList":
                    transactLog = populateSrPartStatusData(transactLog, joinPoint.getArgs()[0]);
                    break; 
                case "getCommodityStatusList":
                    transactLog = populateSrCommodityStatusData(transactLog, joinPoint.getArgs()[0]);
                    break;  
                case "getDmDocumentList":
                    transactLog = populateSrAssociatedDocData(transactLog, joinPoint.getArgs()[0]);
                    break;  
                case "getSupplierSubtiersList":
                    transactLog = populateSrAssociatedSupplierData(transactLog, joinPoint.getArgs()[0]);
                    break;  
                case "calculateSupplierRating":
                    transactLog = populateProcessMonthlyResultsData(transactLog, joinPoint.getArgs()[0]);
                    break;    
                default:
                    break;    
            }
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            if (!"calculateSupplierRating".equals(joinPoint.getSignature().getName())) {
                transactLog.setEventType("Form View");
            }
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    public GTransactLog populateAmIdentData(GTransactLog logData, Object result) throws Throwable {
        
        AuditIdentificationResponseDTO amIdentInfo = new AuditIdentificationResponseDTO();
        BeanUtils.copyProperties(amIdentInfo, result);   
        
        AmRecordAndDescriptionDTO amRecordInfo = amIdentInfo.getAmRecord();
        
        logData.setvNumber(amRecordInfo.getSupplier());
        logData.setSiteCode(amRecordInfo.getSiteCode());
        logData.setModuleType("AM");
        logData.setSequenceNumber(amRecordInfo.getAmsn());
        logData.setRevision(Long.toString(amRecordInfo.getRevision()));
        logData.setForm("Identification");
        
        return logData;
    }
    
    public GTransactLog populateAmResultData(GTransactLog logData, Object result) throws Throwable {
        
        SavedCriteriaListResponseDTO amResultInfo = new SavedCriteriaListResponseDTO();
        BeanUtils.copyProperties(amResultInfo, result);   
        
        AmRecordAndDescriptionDTO amRecordInfo = amResultInfo.getAuditRecord();
        
        logData.setvNumber(amRecordInfo.getSupplier());
        logData.setSiteCode(amRecordInfo.getSiteCode());
        logData.setModuleType("AM");
        logData.setSequenceNumber(amRecordInfo.getAmsn());
        logData.setRevision(Long.toString(amRecordInfo.getRevision()));
        logData.setForm("Results");
        
        return logData;
    }
    
    public GTransactLog populateCaData(GTransactLog logData, Object result) throws Throwable {
        
        CorrectiveActionResponseDTO caResultInfo = new CorrectiveActionResponseDTO();
        BeanUtils.copyProperties(caResultInfo, result);   
        
        Correct caInfo = caResultInfo.getCaResults();

        if (caInfo == null) {
            return logData;
        }

        logData.setvNumber(caInfo.getCaSupplier());
        logData.setSiteCode(caInfo.getSiteCode());
        logData.setModuleType("CA");
        logData.setSequenceNumber(caInfo.getCasn());
        logData.setRevision(Long.toString(caInfo.getRevision()));
        
        if (!isNullorEmpty(caInfo.getCaPn())) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            List<AcExportLicense> exportLicenseList = exportLicenseDAO.getAspectLoggingExportLicense(businessUnits, caInfo.getCaPn());
            if(!exportLicenseList.isEmpty()) {
                logData.setExportLicense(exportLicenseList.get(0).getExportLicense());
                logData.setExportDateValid(exportLicenseList.get(0).getExportDateValid());
                logData.setExportClassificationUs(exportLicenseList.get(0).getExportClassificationUs());
                logData.setExportClassificationUk(exportLicenseList.get(0).getExportClassificationUk());
            }
        }
              
        return logData;
    }
    
    public GTransactLog populateChData(GTransactLog logData, Object result) throws Throwable {
        
        ComplaintHandlingDTO chResultInfo = new ComplaintHandlingDTO();
        BeanUtils.copyProperties(chResultInfo, result);   
        
        ChIdentification chInfo = chResultInfo.getChRecord(); 
        
        logData.setModuleType("CH");
        logData.setSequenceNumber(chInfo.getChsn());
        logData.setRevision(Long.toString(chInfo.getRevision()));
        
        return logData;
    }
    
    public GTransactLog populateDmData(GTransactLog logData, Object result) throws Throwable {
        
        DmRecordGetResponseDTO dmResultInfo = new DmRecordGetResponseDTO();
        BeanUtils.copyProperties(dmResultInfo, result);   
        
        DmDocument dmInfo = dmResultInfo.getDmRecord();
        
        logData.setModuleType("DM");
        logData.setSequenceNumber(dmInfo.getDmsn());
        logData.setRevision(Long.toString(dmInfo.getRevision()));
        
        return logData;
    }
    
    public GTransactLog populateIpData(GTransactLog logData, Object result) throws Throwable {
        
        IPInspectionResponseDTO ipResultInfo = new IPInspectionResponseDTO();
        BeanUtils.copyProperties(ipResultInfo, result);   
        
        IPInspectRecord ipInfo = ipResultInfo.getIpRec(); 
        
        logData.setModuleType("IP");
        logData.setSequenceNumber(ipInfo.getIpsn());
        logData.setRevision(Long.toString(ipInfo.getRevision()));
        
        if (!isNullorEmpty(ipInfo.getPartNumber())) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            List<AcExportLicense> exportLicenseList = exportLicenseDAO.getAspectLoggingExportLicense(businessUnits, ipInfo.getPartNumber());
            if(!exportLicenseList.isEmpty()) {
                logData.setExportLicense(exportLicenseList.get(0).getExportLicense());
                logData.setExportDateValid(exportLicenseList.get(0).getExportDateValid());
                logData.setExportClassificationUs(exportLicenseList.get(0).getExportClassificationUs());
                logData.setExportClassificationUk(exportLicenseList.get(0).getExportClassificationUk());
            }
        } 
              
        return logData;
    }
    
    public GTransactLog populateNcData(GTransactLog logData, Object result) throws Throwable {
        
        NonconformanceDTO ncResultInfo = new NonconformanceDTO();
        BeanUtils.copyProperties(ncResultInfo, result);   
        
        Nonconform ncInfo = ncResultInfo.getNcRecord();
        
        logData.setvNumber(ncInfo.getNcSupplier());
        logData.setSiteCode(ncInfo.getSiteCode());
        logData.setModuleType("NC");
        logData.setSequenceNumber(ncInfo.getNcsn());
        logData.setRevision(Long.toString(ncInfo.getRevision()));
        
        if (!isNullorEmpty(ncInfo.getNcPn())) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            List<AcExportLicense> exportLicenseList = exportLicenseDAO.getAspectLoggingExportLicense(businessUnits, ncInfo.getNcPn());
            if(!exportLicenseList.isEmpty()) {
                logData.setExportLicense(exportLicenseList.get(0).getExportLicense());
                logData.setExportDateValid(exportLicenseList.get(0).getExportDateValid());
                logData.setExportClassificationUs(exportLicenseList.get(0).getExportClassificationUs());
                logData.setExportClassificationUk(exportLicenseList.get(0).getExportClassificationUk());
            }
        } 
        
        return logData;
    }
    
    public GTransactLog populateSiData(GTransactLog logData, Object result) throws Throwable {
        
        SiIdentificationResponseDTO siResultInfo = new SiIdentificationResponseDTO();
        BeanUtils.copyProperties(siResultInfo, result);   
        
        RiRecord siInfo = siResultInfo.getRiRecord();
        
        logData.setvNumber(siInfo.getSupplier());
        logData.setSiteCode(siInfo.getSiteCode());
        logData.setModuleType("SI");
        logData.setSequenceNumber(siInfo.getRisn());
        logData.setRevision(Long.toString(siInfo.getRevision()));
        
        if (!isNullorEmpty(siInfo.getPartNumber())) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            List<AcExportLicense> exportLicenseList = exportLicenseDAO.getAspectLoggingExportLicense(businessUnits, siInfo.getPartNumber());
            if(!exportLicenseList.isEmpty()) {
                logData.setExportLicense(exportLicenseList.get(0).getExportLicense());
                logData.setExportDateValid(exportLicenseList.get(0).getExportDateValid());
                logData.setExportClassificationUs(exportLicenseList.get(0).getExportClassificationUs());
                logData.setExportClassificationUk(exportLicenseList.get(0).getExportClassificationUk());
            }
        }  
        
        return logData;
    }
    
    public GTransactLog populatePurchasingDetailData(GTransactLog logData, Object result) throws Throwable {
        
        PurchasingDetailRequestDTO purchasingDetailRequestInfo = new PurchasingDetailRequestDTO();
        BeanUtils.copyProperties(purchasingDetailRequestInfo, result);   
        
        logData.setPoNumber(purchasingDetailRequestInfo.getPoNumber());
        logData.setPoLine((purchasingDetailRequestInfo.getPoLine() == null)? 0L: purchasingDetailRequestInfo.getPoLine());
        logData.setModuleType("PD");
        
        return logData;
    }
    
    public GTransactLog populateSrVendorData(GTransactLog logData, Object result, String methodName) throws Throwable {
        
        GVendorResultDTO srVendorInfo = new GVendorResultDTO();
        BeanUtils.copyProperties(srVendorInfo, result);   
        
        logData.setvNumber(srVendorInfo.getVNumber());
        logData.setModuleType("SR");
        if ("getGVendor".equals(methodName)) {
            logData.setForm("General");
        }
        
        return logData;
    }
    
    public GTransactLog populateSrVendorSiteData(GTransactLog logData, Object result) throws Throwable {
        
        SiteDetailsRequestDTO srVendorSiteRequest = new SiteDetailsRequestDTO();
        BeanUtils.copyProperties(srVendorSiteRequest, result);   
        
        logData.setvNumber(srVendorSiteRequest.getSupplierNumber());
        logData.setSiteCode(srVendorSiteRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Address");
        
        return logData;
    }
    
    public GTransactLog populateSrRatingHistoryData(GTransactLog logData, Object result) throws Throwable {
        
        SupplierRatingHistoryRequestDTO srRatingHistoryRequest = new SupplierRatingHistoryRequestDTO();
        BeanUtils.copyProperties(srRatingHistoryRequest, result);   
        
        logData.setvNumber(srRatingHistoryRequest.getSupplier());
        logData.setSiteCode(srRatingHistoryRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Rating History");
        
        return logData;
    }
    
    public GTransactLog populateSrSurveyResultsData(GTransactLog logData, Object result) throws Throwable {
        
        VendorSurveyRequestDTO srSurveyResultsRequest = new VendorSurveyRequestDTO();
        BeanUtils.copyProperties(srSurveyResultsRequest, result);   
        
        logData.setvNumber(srSurveyResultsRequest.getSupplierNumber());
        logData.setSiteCode(srSurveyResultsRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Survey Results");
        
        return logData;
    }
    
    public GTransactLog populateSrQualitativeData(GTransactLog logData, Object result) throws Throwable {
        
        SrQICRanksRequestDTO srQualitativeRequest = new SrQICRanksRequestDTO();
        BeanUtils.copyProperties(srQualitativeRequest, result);   
        
        logData.setvNumber(srQualitativeRequest.getSupplierNumber());
        logData.setSiteCode(srQualitativeRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Qualitative Analysis");
        
        return logData;
    }
    
    public GTransactLog populateSrBaseVendorData(GTransactLog logData, Object result, String methodName) throws Throwable {
        
        BaseSupplierRequestDTO srBaseSupplierRequest = new BaseSupplierRequestDTO();
        BeanUtils.copyProperties(srBaseSupplierRequest, result);   
        
        logData.setvNumber(srBaseSupplierRequest.getSupplierNumber());
        logData.setSiteCode(srBaseSupplierRequest.getSiteCode());
        logData.setModuleType("SR");
        if ("supplierProcessCapabilityList".equals(methodName)) {
            logData.setForm("Process Capability");
        } else if ("getCurrentRating".equals(methodName)) {
            logData.setForm("Current Rating");            
        } else if("getSupplierStatusList".equals(methodName)) {
            logData.setForm("Status Update");
        } else if("getSupplierPartCertificationList".equals(methodName)) {
            logData.setForm("Part Certification");
        }
        
        return logData;
    }
    
    public GTransactLog populateSrReportSetupData(GTransactLog logData, Object result) throws Throwable {
        
        VendorReportSetupRequestDTO srReportSetupRequest = new VendorReportSetupRequestDTO();
        BeanUtils.copyProperties(srReportSetupRequest, result);   
        
        logData.setvNumber(srReportSetupRequest.getSupplierNumber());
        logData.setSiteCode(srReportSetupRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Report Setup");
        
        return logData;
    } 
    
    public GTransactLog populateSrSupplierRecoveryData(GTransactLog logData, Object result) throws Throwable {
        
        SupplierRecoveryRequestDTO srSupplierRecoverRequest = new SupplierRecoveryRequestDTO();
        BeanUtils.copyProperties(srSupplierRecoverRequest, result);   
        
        logData.setvNumber(srSupplierRecoverRequest.getSupplierList().get(0));
        logData.setModuleType("SR");
        logData.setForm("Supplier Recovery");
        
        return logData;
    }
    
    public GTransactLog populateSrPartStatusData(GTransactLog logData, Object result) throws Throwable {
        
        PartStatusRequestDTO srPartStatusRequest = new PartStatusRequestDTO();
        BeanUtils.copyProperties(srPartStatusRequest, result);   
        
        logData.setvNumber(srPartStatusRequest.getSupplierNumber());
        logData.setSiteCode(srPartStatusRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Part Status");
        
        return logData;
    }
    
    public GTransactLog populateSrCommodityStatusData(GTransactLog logData, Object result) throws Throwable {
        
        SrCommodityStatusRequestDTO srCommodityStatusRequest = new SrCommodityStatusRequestDTO();
        BeanUtils.copyProperties(srCommodityStatusRequest, result);   
        
        logData.setvNumber(srCommodityStatusRequest.getSupplierNumber());
        logData.setSiteCode(srCommodityStatusRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Commodity Status");
        
        return logData;
    }
    
    public GTransactLog populateSrAssociatedDocData(GTransactLog logData, Object result) throws Throwable {
        
        DmDocumentRequestDTO srAssociatedDocRequest = new DmDocumentRequestDTO();
        BeanUtils.copyProperties(srAssociatedDocRequest, result);

        //com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties(result, srAssociatedDocRequest);
        
        logData.setvNumber(srAssociatedDocRequest.getSupplierNumber());
        logData.setSiteCode(srAssociatedDocRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Associated Documents");
        
        return logData;
    }
    
    public GTransactLog populateSrAssociatedSupplierData(GTransactLog logData, Object result) throws Throwable {
        
        SupplierListRequestDTO srAssociatedSupplierRequest = new SupplierListRequestDTO();
        BeanUtils.copyProperties(srAssociatedSupplierRequest, result);   
        
        logData.setvNumber(srAssociatedSupplierRequest.getSupplierNumber());
        logData.setSiteCode(srAssociatedSupplierRequest.getSiteCode());
        logData.setModuleType("SR");
        logData.setForm("Associated Sub-tiers");
        
        return logData;
    }
    
    public GTransactLog populateProcessMonthlyResultsData(GTransactLog logData, Object result) throws Throwable {
        
        SupplierPerformanceRequestDTO processMonthlyResultsRequest = new SupplierPerformanceRequestDTO();
        BeanUtils.copyProperties(processMonthlyResultsRequest, result); 
        
        if (processMonthlyResultsRequest.isDoNotCalculateRating()) {
            logData.setEventType("Form View");
        } else {
            logData.setEventType("Execute");
        }
        
        String yearMonth = processMonthlyResultsRequest.getRatingYear() + "/" + processMonthlyResultsRequest.getRatingMonth();
        
        logData.setvNumber(processMonthlyResultsRequest.getSupplier());
        logData.setSiteCode(processMonthlyResultsRequest.getSiteCode());
        logData.setModuleType("PMR");
        logData.setForm("Process Monthly");
        logData.setYearMonth(yearMonth);
        
        return logData;
    }

}
