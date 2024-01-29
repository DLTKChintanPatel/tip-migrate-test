package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ContractDAO;
import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLettersDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.enums.CriteriaType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.DefectCodeSubsetDTO;
import com.tiptech.tipqaservices.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionSaveCritDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SerialDTO;
import com.tiptech.tipqaservices.dto.SerialNumberSaveDTO;
import com.tiptech.tipqaservices.dto.helper.DTOHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListResponseDTO;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import static java.util.Objects.nonNull;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.domain.IpInspectionQuantityDelta;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.math.BigInteger;
import java.math.RoundingMode;
import java.util.Locale;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Level;
import org.hibernate.Session;
        
@Service(value = "InspectionService")
@Scope("singleton")
public class InspectionService {

    @Autowired
    private GAutoLevelDAO gAutoLevelDAO;
    
    @Autowired
    private GAqlSampleDAO gAqlSampleDAO;
    
    @Autowired
    private GSampleLettersDAO gSampleLettersDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private UserService userService;
    
    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired 
    InspectionUtilService inspectionUtilService;
    
    @Autowired
    private MemoService memoService;

    @Autowired
    private TransactionDAO transactionDAO;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SnProcService snProcService;

    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    @Autowired
    private IpToolUsageDAO ipToolUsageDAO;
    
    @Autowired
    private ToolUsageService toolUsageService;
    
    @Autowired
    private ContractDAO contractDAO; 
    
    @Autowired OperationDAO operationDAO;

    final static Logger logger = LogManager.getLogger(InspectionService.class);
    long displayNum = 1;
    
    private String getCurrentLevel(String planCode, String busUnit, IpSetup ipSetup) throws Exception {
        String currentLevel = null;
        switch(planCode) {
            case "%":
            case "F":
                break;
            case "AUTO":
                currentLevel = ipSetup.getIpInitAutoLevel();
                break;
            case "Z14":
                currentLevel = ipSetup.getZ14InitSampLvl();
                break;
            case "1916":
                currentLevel = "1916N";
                break;
            default:
                break;
        }

        return currentLevel;
    }
    
    private String getInspectionLevel(String planCode, String currentLevel, String businessUnit, String inspectionLevel) {
        String inspectLevel = null;
        switch(planCode) {
            case "%":
            // this continues to F as neither has an inspection level
            case "F":
                break;
            case "AUTO":
            // this continues to Z14, as inspection level is set the same
            case "Z14":
                if(StringUtils.isEmpty(inspectionLevel)) {
                    GAutoLevel autoLevel = null;
                    if(StringUtils.isNotEmpty(currentLevel)) {
                        autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                    }
                    inspectLevel = (autoLevel == null ? null : autoLevel.getInspectionLevel());
                } else {
                    inspectLevel = inspectionLevel;
                }
                break;
            case "1916":
                if ( "1916N".equals(currentLevel) ) {
                    inspectLevel = inspectionLevel;
                } else {
                    List<GAutoLevel> milLevels;
                    milLevels = gAutoLevelDAO.get1916Levels(businessUnit);
                    // find index of currentLevel
                    int idx = 0;
                    for(idx = 0; idx < milLevels.size(); idx++) {
                        if(currentLevel.equals(milLevels.get(idx).getAutoLevel())) {
                            break;
                        }
                    }
                    if("1916R".equals(currentLevel)) {
                        idx++;
                    } else {
                        idx--;
                    }
                    inspectLevel = milLevels.get(idx).getPlanCode();

                }

                break;
            default:
                inspectLevel = inspectionLevel;
                break;
        }
        return inspectLevel;
    }
    
    private String getSampleLetter(Session session, String businessUnit, String inspectLevel, BigDecimal lotQty) {
        List<GSampleLetters> letList;
        if(session != null) {
            letList = gSampleLettersDAO.getGSampleLettersList(session, businessUnit, inspectLevel);
        } else {
            letList = gSampleLettersDAO.getGSampleLettersList(businessUnit, inspectLevel);
        }
        String letter = null;
        GSampleLetters lastLetter = null;
        for(GSampleLetters item : letList) {
            BigDecimal refSize = null;
            if(item.getLotSize() == null) {
                refSize = BigDecimal.ZERO;
            } else {
                refSize = BigDecimal.valueOf(item.getLotSize());
            }
            if(lotQty.compareTo(refSize) <= 0) {
                letter = item.getCodeLetter();
                break;
            }
            lastLetter = item;
        }
        if(StringUtils.isEmpty(letter) && lastLetter != null) {
            letter = lastLetter.getCodeLetter();
        }
        return letter;
    }
    
    private BigDecimal getSampleSizeByCalculation(Session session, String planCode, String currentLevel, String inspectLevel, BigDecimal aql, String businessUnit, Long percentQty, String measurementType, BigDecimal lotQty) {
        BigDecimal sampleSize = null;
        String letter = null;
        //BigDecimal pq;
        GAqlSample gas;

        switch(planCode) {
            case "%":
//                pq = percentQty;
//                sampleSize = lotQty.multiply(percentQty).divide(BigDecimal.valueOf(100), RoundingMode.CEILING);
                sampleSize = new BigDecimal(((double) percentQty/100) * (lotQty).longValue()); 
                break;
            case "F":
                sampleSize = new BigDecimal(percentQty);
                break;
            case "AUTO":
                GAutoLevel autoLevel;
                if(session != null) {
                    autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                } else {
                    autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                }
                switch(autoLevel.getPlanCode()) {
                    case "%":
                        //pq = new BigDecimal(autoLevel.getPercentQty());
//                        sampleSize = lotQty.multiply(pq).divide(BigDecimal.valueOf(100), RoundingMode.CEILING);
                        sampleSize = new BigDecimal(((double) autoLevel.getPercentQty()/100) * (lotQty).longValue()); //DDD: changed to mach iframe calculation
                        break;
                    case "F":
                        sampleSize = new BigDecimal(autoLevel.getPercentQty());
                        break;
                    default:
                        sampleSize = BigDecimal.ZERO;
                        break;
                }
                break;
            case "Z14":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, currentLevel, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, currentLevel, letter, null);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            case "1916":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, null, currentLevel, letter, measurementType);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, null, currentLevel, letter, measurementType);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            default:
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, inspectLevel, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, inspectLevel, letter, null);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
        }
        if(sampleSize.compareTo(lotQty) > 0) {
            sampleSize = lotQty;
        }
        if(sampleSize.compareTo(BigDecimal.ZERO) < 0) {
            sampleSize = BigDecimal.ZERO;
        }
        return sampleSize.setScale(0, RoundingMode.CEILING);
    }
    
    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Throwable {
        if (isNull(inspectionListingRequestDTO.getSecurityGroups()) || isNull(inspectionListingRequestDTO.getConsolidatedSecurityGroup())){
            throw new IllegalArgumentException(inspectionListingRequestDTO.toString());
        }
        
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties(inspectionResponseDTO, inspectionListingRequestDTO);
        inspectionResponseDTO.setMessage("");
        
        IpType ipTypeDBObj = null;
        
        IpPwadmin ipPwadmin = securityDAO.getIpPwadmin(inspectionListingRequestDTO.getSecurityGroups(), inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpPwadmin(ipPwadmin);
        if (ipPwadmin == null) {
            logger.error("Could not load IP Pwadmin data. Security groups= "+inspectionListingRequestDTO.getSecurityGroups().toString() + ". BU = "+inspectionListingRequestDTO.getBusinessUnit());
            inspectionResponseDTO.setMessage("Could not load IP Pwadmin data.");
            inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);            
        }
        IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpSetup(ipSetup);
            
        if (inspectionListingRequestDTO.getIpsn() == 0) {
            ipTypeDBObj = inspectionDAO.retrieveLatestIpTypeRevision(
                    inspectionListingRequestDTO.getIpType(), inspectionListingRequestDTO.getBusinessUnit());

            performInitialSaveAndUpdateResponse(inspectionResponseDTO, inspectionListingRequestDTO, ipTypeDBObj);
        } else {
            //don't try to lock completed inspection.  
            IpRecord ipRecord = inspectionDAO.getIpRecord(
                    inspectionListingRequestDTO.getBusinessUnit(),
                    inspectionListingRequestDTO.getIpsn());

            ipTypeDBObj = inspectionDAO.getIpType(
                    ipRecord.getTypeCode(),
                    ipRecord.getTypeRev(),
                    ipRecord.getBusinessUnit());

            String errorMessage = "";
            
            boolean lockRecord = isNull(inspectionListingRequestDTO.getLockRecord()) ? true : inspectionListingRequestDTO.getLockRecord(); //If opening the IP in read-only mode do not lock.
            boolean canEdit = !"C".equals(ipRecord.getInspStatus()) || (ipPwadmin != null && "T".equals(ipPwadmin.getEditClosedInsp()) && "C".equals(ipRecord.getInspStatus()));
            if (lockRecord && canEdit) {
                RecordLockingResponseDTO recordLockingResponseDTO
                        = recordLockingService.lockRecord(
                                inspectionListingRequestDTO.getIpsn(),
                                "IP",
                                inspectionListingRequestDTO.getLoginId(),
                                inspectionListingRequestDTO.getBusinessUnit());

                boolean recordLockOk = recordLockingResponseDTO.isSuccess();
                if (!recordLockOk) {
                    errorMessage = recordLockingResponseDTO.getMessage();
                    inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
            
            if (!isNull(errorMessage) && !"".equals(errorMessage)) {
                inspectionResponseDTO.setMessage(inspectionResponseDTO.getMessage() + ". " + errorMessage);
            }
            BeanUtils.copyProperties(inspectionResponseDTO, ipRecord);
            inspectionResponseDTO.setIpType(ipRecord.getIptype()); //ipRecord iptype is all lower case and doesn't copy. 
            //If ipTypeDBObj == null return error. 
            inspectionResponseDTO.setIpTypeObj(ipTypeDBObj);

            inspectionResponseDTO = getInspectionRecord(inspectionResponseDTO,
                    inspectionListingRequestDTO,
                    ipTypeDBObj);
        }
        
        List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                        inspectionListingRequestDTO.getLoginId(),
                        inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setgSkillsToEmpList(gSkillsToEmpList);

        List<GDefectCodes> gDefectCodeList
                = inspectionDAO.getDefectCodeList(inspectionListingRequestDTO.getBusinessUnit(),
                        inspectionListingRequestDTO.getMasterBusinessUnit(),
                        ipTypeDBObj.getUseProcessToDefect(),
                        ipTypeDBObj.getUseDefectLocRel(),
                        inspectionResponseDTO.getProcessCodeList());  //mob 10/4/2016 #33271

        List<DefectCodeSubsetDTO> defectCodeSubsetDTOList = new ArrayList();
        for (GDefectCodes dto : gDefectCodeList) {
            DefectCodeSubsetDTO defectCodeSubsetDTO = new DefectCodeSubsetDTO();
            defectCodeSubsetDTO.setBusinessUnit(dto.getBusinessUnit());
            defectCodeSubsetDTO.setDefectCode(dto.getDefectCode());
            defectCodeSubsetDTO.setDefLongDesc(dto.getDefLongDesc());
            defectCodeSubsetDTOList.add(defectCodeSubsetDTO);
        }
        inspectionResponseDTO.setDefectCodeList(defectCodeSubsetDTOList);

        String allowIpUseCriteriaStatus = inspectionListingRequestDTO.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus();
        List<GOperationStatus> gOperationStatusList
                = inspectionDAO.getGOperationStatus(
                        inspectionListingRequestDTO.getBusinessUnit(), 
                        inspectionListingRequestDTO.getMasterBusinessUnit(),
                        allowIpUseCriteriaStatus);
        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);
        
        //JPC 8/18/16 ID#33332 IP Record Tools. 
        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage(inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpsn());
        inspectionResponseDTO.setIpToolUsageData(toolUsageList);
              
        return inspectionResponseDTO;
    }

    private void performInitialSaveAndUpdateResponse(
            InspectionResponseDTO inspectionResponseDTO,
            InspectionListingRequestDTO inspectionListingRequestDTO,
            IpType ipType) throws Exception {
        
        displayNum = 1;
        
        if (isNull(inspectionResponseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionResponseDTO, InspectionResponseDTO.class));
        }
        if (isNull(inspectionListingRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionListingRequestDTO, InspectionListingRequestDTO.class));
        }
        BigDecimal quantityCount = new BigDecimal(0L);
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentDBDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());
        Boolean isHistorical = null;

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(inspectionResponseDTO.getBusinessUnit());

        createInspectionAndUpdateResponse(inspectionResponseDTO, inspectionListingRequestDTO, ipType, gBusinessUnit);
        //JPC 3/8/16 If no criteria have been generated then skip creation of the inspection. 
        if (!inspectionResponseDTO.getSpecificCriteriaDTOList().isEmpty()) {
            IpRecord ipRecord = new IpRecord();
            BeanUtils.copyProperties(ipRecord, inspectionResponseDTO);
            ipRecord.setWorkOrder(inspectionResponseDTO.getOrderNum());
            ipRecord.setStepOrderSub(inspectionResponseDTO.getSubStepOrder());
            ipRecord.setOperationCode(inspectionResponseDTO.getOperation() == null ? "N/A" : inspectionResponseDTO.getOperation());
            ipRecord.setRStatus("A");
            ipRecord.setQtyRejected(BigDecimal.ZERO);
            ipRecord.setQtyScrap(BigDecimal.ZERO);
            ipRecord.setAuditCommentsMtsn(0L);
            ipRecord.setOrigLotQty(BigDecimal.ZERO);
            ipRecord.setIsTextRevised("F");
            ipRecord.setIsAttachmentRevised("F");
            ipRecord.setIptype(inspectionResponseDTO.getIpType());  //should be copied by the bean copier. 
            ipRecord.setRevision(1L);
            ipRecord.setWhoModified(inspectionResponseDTO.getLoginId());
            ipRecord.setDateModified(dateUtils.getCurrentDBDate());
            inspectionDAO.saveIpRecord(ipRecord);
           
            //mwi 6/14/2016 #32816 - lock the inspection when we create it
            boolean recordLockOk = true;
            String errorMessage = "";

            RecordLockingResponseDTO recordLockingResponseDTO
                    = recordLockingService.lockRecord(
                            ipRecord.getIpsn(),
                            "IP",
                            inspectionListingRequestDTO.getLoginId(),
                            inspectionListingRequestDTO.getBusinessUnit());

            recordLockOk = recordLockingResponseDTO.isSuccess();
            if (!recordLockOk) {
                errorMessage = recordLockingResponseDTO.getMessage();
                inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }            
            inspectionResponseDTO.setMessage(errorMessage);
            
            inspectionResponseDTO.setIpsn(ipRecord.getIpsn());  //Update the response with the newly created IPSN. 
            
            IpTransact ipTransact = null;
            
            if (inspectionResponseDTO.getSerialList().size() > 0) {
                for (SerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
                    serialDTO.setMrpStatus("O");

                    ipTransact = new IpTransact();
                    ipTransact.setIpsn(ipRecord.getIpsn());
                    ipTransact.setBusinessUnit(ipRecord.getBusinessUnit());
                    ipTransact.setQuantity(new BigDecimal(1L));
                    ipTransact.setPartNumber(ipRecord.getPartNumber());
                    ipTransact.setSerialNum(serialDTO.getSerialNum());
                    ipTransact.setDateTransact(dateUtils.getCurrentDBDate());
                    ipTransact.setWhoResp(inspectionResponseDTO.getLoginId());
                    ipTransact.setUidConfirmed("F");
                    ipTransact.setRStatus("A");
                    ipTransact.setMrpStatus("O");
                    ipTransact.setIpTransactSn(0L);

                    transactionDAO.saveIpTransact(ipTransact);

                    serialDTO.setIpTransactSn(ipTransact.getIpTransactSn());
                }
            }
            else {
                if ("T".equals(gBusinessUnit.getAutoCreateConfiguration())
                        && "T".equals(gBusinessUnit.getWorkOrderAsLotCode())
                        && !isNullorEmpty(ipRecord.getPartNumber())) {
                    GItemMaster gItemMaster = itemDAO.getItemMaster(
                        ipRecord.getPartNumber(),
                        ipRecord.getBusinessUnit(),
                        inspectionListingRequestDTO.getMasterBusinessUnit());
                    if ("T".equals(gItemMaster.getTraceByLotCode())) {
                        logger.log(Level.DEBUG, "saveIpTransact Lot-Traceable");
                        String lotCode = ipRecord.getWorkOrder();
                        if (!StringHelper.isNullorEmpty(lotCode)) {
                            ipTransact = new IpTransact();
                            ipTransact.setIpsn(ipRecord.getIpsn());
                            ipTransact.setBusinessUnit(ipRecord.getBusinessUnit());
                            ipTransact.setQuantity(ipRecord.getLotQty());
                            ipTransact.setPartNumber(ipRecord.getPartNumber());
                            ipTransact.setLotCode(lotCode);
                            ipTransact.setDateTransact(currentDBDate);
                            ipTransact.setWhoResp(inspectionResponseDTO.getLoginId());
                            ipTransact.setUidConfirmed("F");
                            ipTransact.setRStatus("A");
                            ipTransact.setMrpStatus("O");
                            transactionDAO.saveIpTransact(ipTransact);
                        }
                    }
                }
            }
            
            inspectionDAO.saveIpRecordToProc(ipRecord, inspectionResponseDTO.getProcessCodeList());

            List<InspectionCriteriaDTO> critList = new ArrayList();

            for (InspectionCriteriaDTO dto : inspectionResponseDTO.getSpecificCriteriaDTOList()) {
                IpResult ipResult = new IpResult();
                ipResult = DTOHelper.inspectionCriteriaDTOToIpResult(ipResult, dto);
                ipResult.setIpsn(ipRecord.getIpsn());
                ipResult.setRevision(1);
                ipResult.setLoginId(dto.getLoginID());
                ipResult.setRevisionDate(null);
                ipResult.setInstAttachmentGrp(dto.getAttachmentGrp());
                ipResult.setResultAttachmentGrp(0L);
                ipResult.setRejectQty(BigDecimal.ZERO);
                ipResult.setFaiComplete("F");
                ipResult.setCp(BigDecimal.ZERO);
                ipResult.setCpk(BigDecimal.ZERO);
                ipResult.setMean(BigDecimal.ZERO);
                ipResult.setStddev(BigDecimal.ZERO);
                ipResult.setBlankInstMtsn(0L);
                ipResult.setIsTextRevised("F");
                ipResult.setResultMtsn(0L);
                if(!"H".equals(ipResult.getCritType())){
                    //TIPQA doesn't save hidden criteria in IP_RESULT
                    inspectionDAO.saveIpResult(ipResult);
                }
                if (("S".equals(ipResult.getCritType()) || "H".equals(ipResult.getCritType())) && (!"N".equals(dto.getPeriodType()))) {
                    Map criteriaMap = getInitialCriteria(ipResult.getCritSn(), ipResult.getBusinessUnit(), ipResult.getCritRev(), inspectionResponseDTO.getIpSetup().getReqCritApproval());
                    isHistorical = (Boolean) criteriaMap.get("isHistorical");
                    IpCriteriaIntfc ipCriteriaIntfc = null;
                    ipCriteriaIntfc = (IpCriteriaIntfc) criteriaMap.get("ipCriteriaIntfc");
                    if (ipCriteriaIntfc != null) {
                        if ("S".equals(ipCriteriaIntfc.getPeriodType())) {
                            if ("D".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusDays(ipCriteriaIntfc.getFrequency());
                            } else if ("W".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusWeeks(ipCriteriaIntfc.getFrequency());
                            } else if ("M".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusMonths(ipCriteriaIntfc.getFrequency());
                            } else if ("Y".equals(ipCriteriaIntfc.getFrequencyType())) {
                                periodDate = currentDate.plusYears(ipCriteriaIntfc.getFrequency());
                            }
                            if(periodDate != null){
                                Instant instant = periodDate.atZone(ZoneId.systemDefault()).toInstant();
                                ipCriteriaIntfc.setDateNextLoad(Date.from(instant));
                            }
                        } else if ("Q".equals(ipCriteriaIntfc.getPeriodType())) {
                            if ("P".equals(ipCriteriaIntfc.getQuantityType())) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add(ipRecord.getLotQty());
                                int qtyCompare = quantityCount.compareTo(ipCriteriaIntfc.getQuantity());
                                if (qtyCompare >= 0) {
                                    quantityCount = new BigDecimal(0L);
                                }
                            } else if ("L".equals(ipCriteriaIntfc.getQuantityType())) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add(new BigDecimal(1L));
                                int qtyCompare = quantityCount.compareTo(ipCriteriaIntfc.getQuantity());
                                if (qtyCompare >= 0) {
                                    quantityCount = new BigDecimal(0L);
                                }
                            }
                        } else if ("E".equals(ipCriteriaIntfc.getPeriodType())) {
                            int qtyCompare = ipCriteriaIntfc.getQuantity().compareTo(new BigDecimal(0L));
                            if (qtyCompare > 0) {
                                if ("P".equals(ipCriteriaIntfc.getQuantityType())) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add(ipRecord.getLotQty());
                                } else if ("L".equals(ipCriteriaIntfc.getQuantityType())) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add(new BigDecimal(1L));
                                }
                            }
                        }
                        ipCriteriaIntfc.setQuantityCount(quantityCount);

                        if (isHistorical) {
                            IpCriteriaHist ipCriteriaHist = new IpCriteriaHist();
                            BeanUtils.copyProperties(ipCriteriaHist, ipCriteriaIntfc);
                            inspectionDAO.saveIpCriteriaHist(ipCriteriaHist);
                        } else {
                            IpCriteria ipCriteria = new IpCriteria();
                            BeanUtils.copyProperties(ipCriteria, ipCriteriaIntfc);
                            inspectionDAO.saveIpCriteria(ipCriteria);
                        }
                        BeanUtils.copyProperties(dto, ipCriteriaIntfc);
                    }
                }
                //Loop based on number of samples. 
                /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
                 one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
                 1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
                 2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
                 3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.    
                 4)     IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
                 */
                long sampleSize = dto.getSampleSize() == 0 ? 1 : dto.getSampleSize();
                List<String> serials = new ArrayList();
                if ("T".equalsIgnoreCase(ipType.getRequireSerialMeasurements()) 
                        && (inspectionListingRequestDTO.getSerials().length == 1 
                            || ((inspectionListingRequestDTO.getSerials().length > 1) && (ipRecord.getLotQty().compareTo(BigDecimal.valueOf(sampleSize)) == 0)))) {
                    Collections.addAll(serials, inspectionListingRequestDTO.getSerials());
                    Collections.sort(serials);       
                }
                if(!"H".equals(ipResult.getCritType())){
                    //TIPQA doesn't save hidden criteria in IP_NUM_RESULT
                    critList.addAll(generateRequiredMeasurementRows(dto, serials, inspectionResponseDTO.getIpsn()));
                }
            }
            inspectionResponseDTO.setSpecificCriteriaDTOList(critList);

            if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect()) && ("T".equals(gBusinessUnit.getIpCreateOutboundOnInsert()))) {
                saveGHostTrans(inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), null);
            }
        }
    }

    private List<InspectionSaveCritDTO> generateRequiredMeasurementRows(
            InspectionCriteriaDTO inputInspectionCriteriaDTO, 
            List<String> serialsList, long ipsn) throws Exception {
        if (isNull(inputInspectionCriteriaDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(inputInspectionCriteriaDTO, InspectionCriteriaDTO.class));
        }
        //Loop based on number of samples. 
        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.            
         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
         */
        long numRows = 1;
        long sampleSize = ((inputInspectionCriteriaDTO.getSampleSize() == 0) ? 1 : inputInspectionCriteriaDTO.getSampleSize());
        
        boolean fillSerialNumber = ((serialsList != null && serialsList.size() > 0));
        String serialnum = "";

        List<InspectionSaveCritDTO> critList = new ArrayList();
        InspectionCriteriaDTO dto = new InspectionCriteriaDTO();
        PropertyHelper.copyProperties(inputInspectionCriteriaDTO, dto, PropertyHelper.getNullPropertyNames(inputInspectionCriteriaDTO)); 
        IpNumResult ipNumResult = null;
        switch (inputInspectionCriteriaDTO.getPreloadQtyType()) {
            case "1":
                //Per jmw there "1" can't work in WEB serialized, because we need the correlation between Serials and pass/fail. See above comment. 
                if (serialsList != null && serialsList.size() > 0) {
                    //Let case "M" run instead. 
                } else {
                    ipNumResult = appendMeasurement(dto, serialnum, ipsn, 0, displayNum++);
                    critList.add(mergeBackIpNumResult(dto,ipNumResult));
                    break;
                }
            case "M":
                numRows = sampleSize;
                for (int i = 1; i <= numRows; i++) {
                    if (fillSerialNumber) {
                        if ((i-1) >= serialsList.size()){
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i-1);
                        }
                    }                        
                    ipNumResult = appendMeasurement(dto, serialnum, ipsn, i, displayNum++);
                    critList.add(mergeBackIpNumResult(dto,ipNumResult));
                }
                break;
            case "S":
                numRows = dto.getNumberRowsPerPiece() == 0 ? 1 : dto.getNumberRowsPerPiece();
                for (int i = 1; i <= sampleSize; i++) {
                    if (fillSerialNumber) {
                        if ((i-1) >= serialsList.size()){
                            serialnum = "";
                        } else {
                            serialnum = serialsList.get(i-1);
                        }
                    }                         
                    for (int j = 1; j <= numRows; j++) {
                        ipNumResult = appendMeasurement(dto, serialnum, ipsn, i, displayNum++);
                        critList.add(mergeBackIpNumResult(dto,ipNumResult));
                    }
                }
                break;
            default:
                break;
        }
        return critList;
    }
    

    private IpNumResult appendMeasurement(InspectionCriteriaDTO dto, String serial, long ipsn, int piece, long displayNum) throws Exception {
        if (isNull(dto)){
            throw new IllegalArgumentException(DebugUtility.objToString(dto, InspectionCriteriaDTO.class));
        }
//        if (isNull(ipNumResult)){
//            throw new IllegalArgumentException(DebugUtility.objToString(ipNumResult, IpNumResult.class));
//        }
        IpNumResult ipNumResult = new IpNumResult();
        ipNumResult.setIpsn(ipsn);
        ipNumResult.setCritCode(dto.getCritCode());
        ipNumResult.setRStatus("A");
        ipNumResult.setCritType(dto.getCritType());
        ipNumResult.setCritSn(dto.getCritSN());
        ipNumResult.setBusinessUnit(dto.getBusinessUnit());
        if (piece > 0) {
            ipNumResult.setPiece(String.format("%03d", piece));
        } else {
            ipNumResult.setPiece("");
        }
        ipNumResult.setMeasurementType(dto.getMeasurementType());
        ipNumResult.setDisplayNumber(displayNum);
        if (serial != null && !"".equals(serial)) {
            ipNumResult.setSerialNum(serial);
        }
        inspectionDAO.saveIpNumResult(ipNumResult);
        return ipNumResult;
    }

    private InspectionSaveCritDTO mergeBackIpNumResult(InspectionCriteriaDTO dto, IpNumResult ipNumResult) throws Exception {
        if (isNull(ipNumResult)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipNumResult, IpNumResult.class));
        }
        InspectionSaveCritDTO c = new InspectionSaveCritDTO();
        PropertyHelper.copyProperties(dto, c, PropertyHelper.getNullPropertyNames(dto));
        PropertyHelper.copyProperties(ipNumResult, c, PropertyHelper.getNullPropertyNames(ipNumResult));
        c.setRowOrder(ipNumResult.getDisplayNumber());
        c.setSerialNumber(ipNumResult.getSerialNum());
        return c;
    }

    private void saveGHostTrans(InspectionResponseDTO inspectionResponseDTO, long ipsn, String hostOrderNumber, Date dateCompleted) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(inspectionResponseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionResponseDTO, InspectionResponseDTO.class));
        }
        GHostTrans gHostTrans = null;
        gHostTrans = new GHostTrans();
        BeanUtils.copyProperties(gHostTrans, inspectionResponseDTO);
        logger.log(Level.DEBUG, "set gHostTrans data");
        gHostTrans.setTranstat("R");
        gHostTrans.setModuleCode("IP");
        gHostTrans.setQaOrderNumber(inspectionResponseDTO.getOrderNum());
        gHostTrans.setOperationCode(inspectionResponseDTO.getOperation());
        gHostTrans.setStepOrderSub(inspectionResponseDTO.getSubStepOrder());
        gHostTrans.setOpControlInspection("F");
        gHostTrans.setOpControlManufacturing("F");
        gHostTrans.setOpControlOsp("F");
//        gHostTrans.setQtyAccepted(new BigDecimal(0L)); Set by copyProperties above.
//        gHostTrans.setQtyMrb(new BigDecimal(0L));  Set by copyProperties above.
        gHostTrans.setQtyRejected(new BigDecimal(0L));
        gHostTrans.setQtyScrap(new BigDecimal(0L));
        gHostTrans.setInspId(ipsn);
        gHostTrans.setDateModified(dateUtils.getCurrentSQLDate());
        if ("C".equals(inspectionResponseDTO.getInspStatus())) {
            gHostTrans.setDateCompleted(dateCompleted);
        }
        gHostTrans.setInspBy(inspectionResponseDTO.getInspBy());
        logger.log(Level.DEBUG, "save gHostTrans data");
        long gHostTransPk = inspectionDAO.saveGHostTrans(gHostTrans);

        for (SerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
            GHostTransDisp gHostTransDisp = null;
            //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
            //if (gHostTransDisp == null) {
            gHostTransDisp = new GHostTransDisp();
            //}
            logger.log(Level.DEBUG, "set gHostTransDisp data");
            gHostTransDisp.setTranstat("R");
            gHostTransDisp.setModuleCode("IP");
            gHostTransDisp.setinspId(ipsn);
            gHostTransDisp.setDisposition(serialDTO.getMrpStatus());
            gHostTransDisp.setQuantity(new BigDecimal(1L));
            gHostTransDisp.setBusinessUnit(inspectionResponseDTO.getBusinessUnit());
            gHostTransDisp.setQaOrderNumber(inspectionResponseDTO.getOrderNum());
            gHostTransDisp.setSerialNum(serialDTO.getSerialNum());
            gHostTransDisp.setHostOrderNumber(hostOrderNumber);
            gHostTransDisp.setdateModified(dateUtils.getCurrentSQLDate());
            gHostTransDisp.setgHostTransPk(gHostTransPk);
            logger.log(Level.DEBUG, "save gHostTransDisp data");
            inspectionDAO.saveGHostTransDisp(gHostTransDisp);
        }
    }

    private Map getInitialCriteria(Long critSn, String businessUnit, Long critRev, String reqCritApprovalIpSetupFlag) {
        Map resultMap = new HashMap();
        boolean reqCritApproval = ("T".equals(reqCritApprovalIpSetupFlag));
        resultMap.put("isHistorical", reqCritApproval);
        IpCriteriaIntfc ipCriteriaIntfc = null;
        if (reqCritApproval) {
           ipCriteriaIntfc = inspectionDAO.getCriteria(critSn, critRev, businessUnit, true); 
        }
        if (ipCriteriaIntfc == null) {
            ipCriteriaIntfc = inspectionDAO.getCriteria(critSn, critRev, businessUnit);
        }
        resultMap.put("ipCriteriaIntfc", ipCriteriaIntfc);
        return resultMap;
    }

    private InspectionResponseDTO getInspectionRecord(InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {
        if (isNull(inspectionResponseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionResponseDTO, InspectionResponseDTO.class));
        }
        if (isNull(inspectionListingRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionListingRequestDTO, InspectionListingRequestDTO.class));
        }
        if (inspectionResponseDTO.getPartGroup() == null || inspectionResponseDTO.getCommRefNum() == null) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(inspectionResponseDTO.getPartNumber(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getMasterBusinessUnit());
            if (StringUtils.isEmpty(inspectionResponseDTO.getPartGroup())) {
                inspectionResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            }
            if (StringUtils.isEmpty(inspectionResponseDTO.getCommRefNum())) {
                inspectionResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            }
            inspectionResponseDTO.setPartDesc(gItemMaster.getPartDesc());
        }

        // loading serial numbers
        List<IpTransact> ipTransactionList = transactionDAO.getTransactionList(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
        for (IpTransact ipTransact : ipTransactionList) {
            SerialDTO serialDTO = new SerialDTO();
            serialDTO.setDateTransact(ipTransact.getDateTransact());
            serialDTO.setIpTransactSn(ipTransact.getIpTransactSn());
            serialDTO.setMrpStatus(ipTransact.getMrpStatus());
            serialDTO.setSerialNum(ipTransact.getSerialNum());
            serialDTO.setChildNcsn(ipTransact.getChildNcsn());  //JPC 4/6/16 ID#31949
            inspectionResponseDTO.getSerialList().add(serialDTO);
        }

        // load existing ip criteria
        List<IpResult> ipResultList = inspectionDAO.getIpResultList(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
        inspectionResponseDTO.setSpecificCriteriaDTOList(transformIpResults(ipResultList, ipType, inspectionResponseDTO));

        return inspectionResponseDTO;
    }

    private List<InspectionCriteriaDTO> transformIpResults(List<IpResult> ipResultList, IpType ipType, InspectionResponseDTO inspectionResponseDTO) throws Exception {
        if (isNull(ipType)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipType, IpType.class));
        }
        if (isNull(inspectionResponseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionResponseDTO, InspectionResponseDTO.class));
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList();
        Long lotQty = Long.valueOf(inspectionResponseDTO.getLotQty());
        IpSetup ipSetup = inspectionResponseDTO.getIpSetup();
        
        for (IpResult ipResult : ipResultList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
            IpCriteriaIntfc ipCriteria = null;
            IpCommCritIntfc ipCommCrit = null;

            BeanUtils.copyProperties(inspectionCriteriaDTO, ipResult);

            inspectionCriteriaDTO.setPk(ipResult.getIpResultPk());
            inspectionCriteriaDTO.setLoginID(ipResult.getLoginId());
            inspectionCriteriaDTO.setCritSN(ipResult.getCritSn());

            inspectionCriteriaDTO.setAttachmentGrp(ipResult.getInstAttachmentGrp());
            
            inspectionCriteriaDTO.setInternalCritType(ipResult.getIntCritType());

            // get Memo Text
            if (!Objects.isNull(inspectionCriteriaDTO.getResultMtsn()) && inspectionCriteriaDTO.getResultMtsn() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("IP");
                memoRequestDTO.setrStatus("A");

                memoRequestDTO.setMtsn(inspectionCriteriaDTO.getResultMtsn());
                inspectionCriteriaDTO.setResult(memoService.getMemoText(memoRequestDTO, inspectionCriteriaDTO.getBusinessUnit(), false).getText());
            } else {
                inspectionCriteriaDTO.setResult("");
            }

            // load existing ip criteria
            if ("X".equals(ipResult.getCritType())) {
                inspectionCriteriaDTO.setBlankInstructionsMTSN(ipResult.getBlankInstMtsn());
                inspectionCriteriaDTO.setMeasurementRequired(false);

                if (StringUtils.isEmpty(ipResult.getBlankCritDesc())) {
                    inspectionCriteriaDTO.setCritDesc("INFO");
                } else {
                    inspectionCriteriaDTO.setBlankCritDesc(ipResult.getBlankCritDesc());
                    inspectionCriteriaDTO.setCritDesc(ipResult.getBlankCritDesc());
                }
                //JPC 3/11/16 Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
                inspectionCriteriaDTO.setToleranceType("T");
            } else if ("S".equals(ipResult.getCritType()) || "D".equals(ipResult.getCritType())) {
                ipCriteria = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.  If a Default criteria, pull from current. 
                if (!"T".equalsIgnoreCase(ipSetup.getReqCritApproval()) || "D".equals(ipResult.getCritType())) {
                    ipCriteria = inspectionDAO.getCriteria(ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit());
                }
                if (ipCriteria == null) {
                    ipCriteria = inspectionDAO.getCriteria(ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit(), true);
                }
                if (ipCriteria != null) {
                    inspectionCriteriaDTO.setCritDesc(ipCriteria.getCritDesc());
                    inspectionCriteriaDTO.setInstructionsMTSN(ipCriteria.getInstMtsn());
                    inspectionCriteriaDTO.setSpecMin(ipCriteria.getSpecMin());
                    inspectionCriteriaDTO.setTarget(ipCriteria.getTarget());
                    inspectionCriteriaDTO.setSpecMax(ipCriteria.getSpecMax());
                    inspectionCriteriaDTO.setMeasurementRequired(ipCriteria.getMeasurementReq().equals("T"));
                    inspectionCriteriaDTO.setToleranceType(ipCriteria.getToleranceType());
                    inspectionCriteriaDTO.setMeasurementType(ipCriteria.getMeasurementType());
                    inspectionCriteriaDTO.setPreloadQtyType(ipCriteria.getPreloadQtyType());
                    inspectionCriteriaDTO.setNumberRowsPerPiece(ipCriteria.getNumberRowsPerPiece());
                    inspectionCriteriaDTO.setAttachmentGrpViewable(ipCriteria.getAttachmentGrpViewable());
                    inspectionCriteriaDTO.setPrvntIfPriorCritIncmp(ipCriteria.getPrvntIfPriorCritIncmp());
                    inspectionCriteriaDTO.setToolNumbersRequired(ipCriteria.getToolNumbersRequired());
                    inspectionCriteriaDTO.setMinimumNumberToolsRequired(ipCriteria.getMinimumNumberToolsRequired());
                    inspectionCriteriaDTO.setMinimumDecimalPrecision(ipCriteria.getMinimumDecimalPrecision());
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), new Long(lotQty.longValue()));
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                    inspectionCriteriaDTO.setPeriodType(ipCriteria.getPeriodType());
                    inspectionCriteriaDTO.setValidateAlphanumVal(ipCriteria.getValidateAlphanumVal());
                    inspectionCriteriaDTO.setAlphaNumericTarget(ipCriteria.getAlphaNumericTarget());
                }

            } else {  //Common Criteria. 
                ipCommCrit = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.
                if (!"T".equalsIgnoreCase(ipSetup.getReqCritApproval())) {
                    ipCommCrit = inspectionDAO.getCriteria(ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit());
                }
                if (ipCommCrit == null) {
                    ipCommCrit = inspectionDAO.getCriteria(ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit(), true);
                }
                if (ipCommCrit != null) {
                    inspectionCriteriaDTO.setCritDesc(ipCommCrit.getCritDesc());
                    inspectionCriteriaDTO.setInstructionsMTSN(ipCommCrit.getInstMtsn());
                    inspectionCriteriaDTO.setSpecMin(ipCommCrit.getSpecMin());
                    inspectionCriteriaDTO.setTarget(ipCommCrit.getTarget());
                    inspectionCriteriaDTO.setSpecMax(ipCommCrit.getSpecMax());
                    inspectionCriteriaDTO.setMeasurementRequired(ipCommCrit.getMeasurementReq().equals("T"));
                    inspectionCriteriaDTO.setToleranceType(ipCommCrit.getToleranceType());
                    inspectionCriteriaDTO.setMeasurementType(ipCommCrit.getMeasurementType());
                    inspectionCriteriaDTO.setPreloadQtyType(ipCommCrit.getPreloadQtyType());
                    inspectionCriteriaDTO.setNumberRowsPerPiece(ipCommCrit.getNumberRowsPerPiece());
                    inspectionCriteriaDTO.setAttachmentGrpViewable(ipCommCrit.getAttachmentGrpViewable());
                    inspectionCriteriaDTO.setPrvntIfPriorCritIncmp(ipCommCrit.getPrvntIfPriorCritIncmp());
                    inspectionCriteriaDTO.setToolNumbersRequired(ipCommCrit.getToolNumbersRequired());
                    inspectionCriteriaDTO.setMinimumNumberToolsRequired(ipCommCrit.getMinimumNumberToolsRequired());
                    inspectionCriteriaDTO.setMinimumDecimalPrecision(ipCommCrit.getMinimumDecimalPrecision());
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCommCrit.getPlanCode(), ipCommCrit.getPercentQty(), new Long(lotQty.longValue()));
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                }
            }

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }
        // remove duplicate entries
        inspectionCriteriaDTOList = removeDuplicates(inspectionCriteriaDTOList);
        //Sort based on sort order. 
        inspectionCriteriaDTOList = sortCriteria(inspectionCriteriaDTOList);

        // Add measurements
        List<IpNumResult> ipNumResultList = null;
        if (ipResultList.size() > 0) {
            IpResult firstIpResult = ipResultList.get(0);
            ipNumResultList = inspectionDAO.getIpNumResultByIPSN(firstIpResult.getIpsn(), firstIpResult.getBusinessUnit());
        }
        long rowOrder = 1;
        List<InspectionCriteriaDTO> criteriaAndMeasurementCombinedList = new ArrayList();
        for (InspectionCriteriaDTO inspectionCriteriaDTO : inspectionCriteriaDTOList) {
            boolean measurementWasFound = false;
            for (IpNumResult ipNumResult : ipNumResultList) {
                if (inspectionCriteriaDTO.getCritCode().equals(ipNumResult.getCritCode()) && 
                        inspectionCriteriaDTO.getCritSN().equals(ipNumResult.getCritSn()) && 
                        inspectionCriteriaDTO.getCritType().equals(ipNumResult.getCritType())) {
                    measurementWasFound = true;
                    InspectionCriteriaDTO inspectionCriteriaWithMeasurementDTO = new InspectionCriteriaDTO();
                    PropertyHelper.copyProperties(inspectionCriteriaDTO, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(inspectionCriteriaDTO));
                    PropertyHelper.copyProperties(ipNumResult, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames(ipNumResult));
                    inspectionCriteriaWithMeasurementDTO.setSerialNumber(ipNumResult.getSerialNum());
                    inspectionCriteriaWithMeasurementDTO.setDateCapture(ipNumResult.getDateCapture());
                    inspectionCriteriaWithMeasurementDTO.setDataCollection(ipNumResult.getDataCollection());
//                    inspectionCriteriaWithMeasurementDTO.setRowOrder(ipNumResult.getDisplayNumber() == null ? rowOrder :ipNumResult.getDisplayNumber());
                    inspectionCriteriaWithMeasurementDTO.setRowOrder(rowOrder++);
                    criteriaAndMeasurementCombinedList.add(inspectionCriteriaWithMeasurementDTO);
                }
            }
            if (!measurementWasFound) {
                inspectionCriteriaDTO.setRowOrder(rowOrder++);
                long sampleSize = inspectionCriteriaDTO.getSampleSize() == 0 ? 1 : inspectionCriteriaDTO.getSampleSize();
                List<String> serials = new ArrayList();
                if ("T".equalsIgnoreCase(ipType.getRequireSerialMeasurements())
                        && (inspectionResponseDTO.getSerialList().size() == 1
                        || ((inspectionResponseDTO.getSerialList().size() > 1) && (lotQty.compareTo(Long.valueOf(sampleSize)) == 0)))) {
                    for (SerialDTO sn : inspectionResponseDTO.getSerialList()) {
                        serials.add(sn.getSerialNum());
                    }
                }
                Collections.sort(serials);
                List<InspectionSaveCritDTO> inspSaveCritDTO = generateRequiredMeasurementRows(inspectionCriteriaDTO, serials, inspectionResponseDTO.getIpsn());
                if(inspSaveCritDTO != null && inspSaveCritDTO.size() > 0){
                    criteriaAndMeasurementCombinedList.addAll(inspSaveCritDTO);
                }
                else{
                    //Nothing was added to the list. Decrement rowOrder back to previous value.
                    rowOrder--;
                }
            }
        }
        return criteriaAndMeasurementCombinedList;
    }

    private InspectionResponseDTO createInspectionAndUpdateResponse(
            InspectionResponseDTO inspectionResponseDTO,
            InspectionListingRequestDTO inspectionListingRequestDTO,
            IpType ipType,
            GBusinessUnit gBusinessUnit) throws Exception {
        if (isNull(inspectionResponseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionResponseDTO, InspectionResponseDTO.class));
        }
        if (isNull(inspectionListingRequestDTO) || isNull(inspectionListingRequestDTO.getSerials())){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionListingRequestDTO, InspectionListingRequestDTO.class));
        }
        Long faiIpsn = 0L;
        IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpSetup(ipSetup);
        //TODO!!! The following 3 setters can be moved to line 111 before calling performInitialSaveAndUpdateResponse
        inspectionResponseDTO.setIpTypeObj(ipType);
        if (ipType != null) {
            inspectionResponseDTO.setTypeCode(ipType.getTypeCode());
            inspectionResponseDTO.setTypeRev(ipType.getTypeRev());
        }

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(
                inspectionListingRequestDTO.getOrderNum(),
                inspectionListingRequestDTO.getBusinessUnit());

        if (gWorkOrders == null) {
            throw new Exception("This Work Order is invalid : " + inspectionListingRequestDTO.getOrderNum());
        }

        /**
         * Copying properties and then setting the values to response
         * individually does not make sense. TODO !!
         */
        BeanUtils.copyProperties(inspectionResponseDTO, gWorkOrders);

        inspectionResponseDTO.setOrderNum(gWorkOrders.getWorkOrder());
        inspectionResponseDTO.setDueDate(gWorkOrders.getSchCompleteDate());
        inspectionResponseDTO.setOrderDate(gWorkOrders.getJobdate());
        inspectionResponseDTO.setPartPlanner(gWorkOrders.getPlanner());
        inspectionResponseDTO.setCustomerNumber(gWorkOrders.getCustomerId());

        //mob 4/6/16 #32300: We don't want the FactoryCode to be populated from WorkOrder; fallback is ItemMaster
        inspectionResponseDTO.setFactoryCode(inspectionListingRequestDTO.getFactory());
        //mob 4/6/16 #32300: For warehouse, fallback is WorkOrder
        if (isNullorEmpty(gWorkOrders.getWarehouse()) && nonNull(inspectionListingRequestDTO.getWarehouse())) {
            inspectionResponseDTO.setWarehouse(inspectionListingRequestDTO.getWarehouse());
        }
        
        Boolean tracebyLot = false;
        GItemMaster gItemMaster = itemDAO.getItemMaster(
                gWorkOrders.getPartNumber(),
                inspectionListingRequestDTO.getBusinessUnit(),
                inspectionListingRequestDTO.getMasterBusinessUnit());

        if (gItemMaster != null) {
            tracebyLot = "T".equals(gItemMaster.getTraceByLotCode());
            inspectionResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            inspectionResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            inspectionResponseDTO.setPartCriticalityCode(gItemMaster.getPartCriticalityCode());
            inspectionResponseDTO.setPartDesc(gItemMaster.getPartDesc());

            //mob 4/6/16 #32300: Added missing assignment; for FactoryCode, fallback is ItemMaster
            if (isNullorEmpty(inspectionResponseDTO.getFactoryCode()) && nonNull(gItemMaster.getFactoryCode())) {
                inspectionResponseDTO.setFactoryCode(gItemMaster.getFactoryCode());
            }
        }
        
        if ("T".equals(inspectionListingRequestDTO.getCreateFAI())){
            List<String> businessUnits = new ArrayList();
            if ("T".equals(gBusinessUnit.getControlInspectionsAtMbu())) {
                businessUnits.add(gBusinessUnit.getParentBu());
            } else {
                businessUnits.add(gBusinessUnit.getBusinessUnit());
            }
            
            GOperation operationRecord = operationDAO.getOperation(inspectionResponseDTO.getOperation(),
                    gBusinessUnit.getBusinessUnit(), gBusinessUnit.getParentBu());
            boolean reqFAI = (("T".equals(ipType.getFirstReceipt()) && ("T".equals(operationRecord.getUseForFAIProcessing()))));
            IpFirstReceipt ipFirstReceipt = inspectionDAO.checkFAIExists(gWorkOrders.getPartNumber(), 
                    ipSetup.getIgnorePartRev(), gItemMaster.getPartRevision(), 
                    inspectionResponseDTO.getOperation(), businessUnits, ipType.getFirstArticleKeyRel());
             
            boolean faiExists = (ipFirstReceipt != null);
            if (reqFAI && ((!faiExists) || (faiExists && "T".equals(ipFirstReceipt.getFaiComplete()) && 
                    "T".equals(ipType.getForceFiIfFirst()) && "A".equals(ipType.getFaiProcessType())))){
                inspectionResponseDTO.setIpType("F");
            }
            
            if (reqFAI && faiExists && "A".equals(ipType.getFaiProcessType()) && "F".equals(ipFirstReceipt.getFaiComplete())) {
                inspectionResponseDTO.setIpType("D");
                faiIpsn = ipFirstReceipt.getIpsn();
            }            
        }

            
        if("T".equals(ipType.getForceWoSn()) && "T".equals(gItemMaster.getTraceBySerialNumber()) && inspectionListingRequestDTO.getSerials().length <= 0){
                logger.error("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection");
                inspectionResponseDTO.setMessage("The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection");
                inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO); 
        }
        else{
            inspectionResponseDTO.setInspStatus("S");
            inspectionResponseDTO.setFromHost("F");
            inspectionResponseDTO.setSerializedFrmHst("F");
            inspectionResponseDTO.setIsSerialized("F");
            inspectionResponseDTO.setIsLotControlled("F");
            inspectionResponseDTO.setLotResultMtsn(0L);

            if (inspectionListingRequestDTO.getSerials().length > 0) {
                inspectionListingRequestDTO.setLotQty(inspectionListingRequestDTO.getSerials().length);
            }
            inspectionResponseDTO.setLotQty(inspectionListingRequestDTO.getLotQty());
            inspectionResponseDTO.setQtyAccepted(BigDecimal.ZERO);
            inspectionResponseDTO.setQtyMrb(BigDecimal.ZERO);

            if (inspectionListingRequestDTO.getSerials() != null
                    && inspectionListingRequestDTO.getSerials().length > 0) {
                inspectionResponseDTO.setIsSerialized("T");
            }
            else {
                if ("T".equals(gBusinessUnit.getAutoCreateConfiguration()) 
                        && ("T".equals(gBusinessUnit.getWorkOrderAsLotCode())) 
                        && (!StringHelper.isNullorEmpty(gWorkOrders.getWorkOrder()))
                        && (tracebyLot)) {
                    inspectionResponseDTO.setIsLotControlled("T");
                }
            }

            SerialDTO serialDTO = null;
            for (String serialNum : inspectionListingRequestDTO.getSerials()) {
                serialDTO = new SerialDTO();
                BeanUtils.copyProperties(serialDTO, inspectionResponseDTO);
                serialDTO.setSerialNum(serialNum);
                inspectionResponseDTO.getSerialList().add(serialDTO);
            }

            if (inspectionListingRequestDTO.getProcessCodes() != null) {
                /**
                 * TODO : This could be a problem since we are adding both the lists
                 * and not treating them as a Set to avoid duplicates.
                 */
                Collections.addAll(
                        inspectionResponseDTO.getProcessCodeList(),
                        inspectionListingRequestDTO.getProcessCodes());
            }
            inspectionResponseDTO.setInspBy(inspectionListingRequestDTO.getLoginId());
            inspectionResponseDTO.setStartedBy(inspectionListingRequestDTO.getLoginId());
            inspectionResponseDTO.setWhoModified(inspectionListingRequestDTO.getLoginId());
            inspectionResponseDTO.setrStatus("A");
            inspectionResponseDTO.setAttachmentGrp(0L);
            inspectionResponseDTO.setReinspect("F");
            inspectionResponseDTO.setUsedInZ14Samp("F");
            inspectionResponseDTO.setIsKeyDataModified("F");
            inspectionResponseDTO.setCheckedOut("F");
            inspectionResponseDTO.setCopiedOffline("F");
            inspectionResponseDTO.setMrpStatus("O");
            inspectionResponseDTO.setDateInsp(dateUtils.getCurrentDBDate());

            Long stepOrder = ((inspectionListingRequestDTO.getStepOrder() == null)
                    ? null
                    : Long.valueOf(inspectionListingRequestDTO.getStepOrder()));
            Long subStepOrder = ((inspectionListingRequestDTO.getSubStepOrder() == null)
                    ? null
                    : Long.valueOf(inspectionListingRequestDTO.getSubStepOrder()));
            
            String inspectionType = "";

            if ("D".equals(inspectionResponseDTO.getIpType()) || "F".equals(inspectionResponseDTO.getIpType())){
                inspectionType = inspectionResponseDTO.getIpType();
            } else {
                //JPC 6/16/16 ID#32853 determine the inspection type. 
                inspectionType = inspectionListingRequestDTO.getInspectionType();
                if (StringUtils.isEmpty(inspectionType)){
                    inspectionType = inspectionListingRequestDTO.getInspectionType();
                }
                if (StringUtils.isEmpty(inspectionType)) {
                    if (ipType != null) {
                        logger.debug("No inspection Type was set on request, so using IP Type default of " + ipType.getDfltNewInspType());
                        inspectionType = ipType.getDfltNewInspType();                
                    } else {
                        logger.error("ipType Object is null, setting Inspection Type to 'L' for criteria load.");
                        inspectionType = "L";
                    }
                }
                inspectionType = inspectionType.toUpperCase(Locale.US);
                inspectionResponseDTO.setIpType(inspectionType);
            }
            
            List<InspectionCriteriaDTO> criteriaDTOList = new ArrayList();
            if ("D".equals(inspectionType)) {
                 criteriaDTOList = getFAICriteria(faiIpsn, gBusinessUnit.getBusinessUnit(), inspectionResponseDTO.getLotQty(), ipSetup);     
            }

            List<IpCriteriaIntfc> ipCriteriaList = inspectionDAO.getSpecificCriteria(
                    inspectionListingRequestDTO.getProcessCodes(),
                    inspectionResponseDTO.getLotQty(),
                    inspectionListingRequestDTO.getBusinessUnit(),
                    inspectionResponseDTO.getPartNumber(),
                    inspectionResponseDTO.getOperation(),
                    gWorkOrders.getCustomerId(),
                    stepOrder,
                    subStepOrder,
                    gWorkOrders.getPartRevision(),
                    gWorkOrders.getHostOrganization(),
                    inspectionListingRequestDTO.getMasterBusinessUnit(),
                    inspectionListingRequestDTO.getLoginId(),
                    ipSetup.getReqCritApproval(),
                    ipSetup.getCleanDfltKeyValue(),
                    inspectionType);
            
            if ("D".equals(inspectionType)) {
                criteriaDTOList.addAll(filterSpecificCriteria(ipCriteriaList, inspectionResponseDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpSetup()));
            } else {
                criteriaDTOList = filterSpecificCriteria(ipCriteriaList, inspectionResponseDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpSetup());
            }
            
            for (CriteriaType criteriaType : CriteriaType.values()) {
                List<IpCommCritIntfc> criteriaFromThisPass = new ArrayList();
                /**
                 * TODO - Get Common Criteria method in inspectionDAO can be
                 * refactored to send one collection instead of two due to
                 * difference in parameters
                 */
                criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getOperation(),
                        inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionResponseDTO.getCommRefNum(),
                        inspectionResponseDTO.getPartGroup(), true, inspectionType, inspectionResponseDTO.getWarehouse()));

                criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), null,
                        inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionResponseDTO.getCommRefNum(),
                        inspectionResponseDTO.getPartGroup(), inspectionType, inspectionResponseDTO.getWarehouse()));

                criteriaDTOList.addAll(loadCommonCriteria(criteriaFromThisPass, criteriaType, inspectionResponseDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(), ipSetup));
            }

            if ((criteriaDTOList.isEmpty())) {
                if(isNull(ipType)){
                    throw new IllegalArgumentException(DebugUtility.objToString(ipType, IpType.class));
                }
                if ("T".equals(ipType.getUseDefIfnoCrit())) {
                    String businessUnitForCriteria = null;
                    if ((inspectionListingRequestDTO.getMasterBusinessUnit() == null) || (inspectionListingRequestDTO.getMasterBusinessUnit().trim().length() == 0)) {
                        businessUnitForCriteria = inspectionListingRequestDTO.getBusinessUnit();
                    } else {
                        businessUnitForCriteria = inspectionListingRequestDTO.getMasterBusinessUnit();
                    }
                    List<IpCriteriaIntfc> defaultCriteriaList = inspectionDAO.getDefaultCriteria(businessUnitForCriteria, inspectionType);
                    criteriaDTOList.addAll(loadDefaultCriteria(defaultCriteriaList, inspectionListingRequestDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(), ipSetup));
                } else {
                    //JPC 3/8/16 ID#31948 Send message to view instead of creating inspection. 
                    if (ipType.getNoCritCmnt1() != null && ipType.getNoCritCmnt2() != null && ipType.getNoCritCmnt3() != null && ipType.getNoCritCmnt1().concat(ipType.getNoCritCmnt2()).concat(ipType.getNoCritCmnt3()).length() > 0) {
                        inspectionResponseDTO.setMessage(ipType.getNoCritCmnt1().concat("\n").concat(ipType.getNoCritCmnt2()).concat("\n").concat(ipType.getNoCritCmnt3()));
                    } else {
                        inspectionResponseDTO.setMessage("No Criteria on file.  Please contact your System Administrator.");
                    }
                    inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            } else {
                criteriaDTOList = removeDuplicates(criteriaDTOList);
                criteriaDTOList = sortCriteria(criteriaDTOList);
            }

            inspectionResponseDTO.setSpecificCriteriaDTOList(criteriaDTOList);
            processDMTemplatesAndUpdateCriteriaDTOList(inspectionResponseDTO);
        }
        return inspectionResponseDTO;
    }

    private void processDMTemplatesAndUpdateCriteriaDTOList(
            InspectionResponseDTO responseDTO) throws Exception {
        if (isNull(responseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(responseDTO, InspectionResponseDTO.class));
        }
        AttachmentCopyRequestDTO attachmentCopyRequestDTO = null;
        AttachmentRequestDTO copyToRequestDTO = new AttachmentRequestDTO();
        AttachmentRequestDTO copyFromRequestDTO = new AttachmentRequestDTO();
        copyFromRequestDTO.setModuleType("IP");
        copyFromRequestDTO.setrStatus("A");

        for (InspectionCriteriaDTO inspectionCriteriaDTO : responseDTO.getSpecificCriteriaDTOList()) {
            if (inspectionCriteriaDTO.getAttachmentGrpTemplate() > 0) {
                
                copyFromRequestDTO.setBusinessUnit(inspectionCriteriaDTO.getOriginatingBusinessUnit());
                copyFromRequestDTO.setAttachmentGrp(inspectionCriteriaDTO.getAttachmentGrpTemplate());
                
                attachmentCopyRequestDTO = new AttachmentCopyRequestDTO();
                attachmentCopyRequestDTO.setCopyFromAttachmentDTO(copyFromRequestDTO);
                
                BeanUtils.copyProperties(copyToRequestDTO, copyFromRequestDTO);
                copyToRequestDTO.setBusinessUnit(responseDTO.getBusinessUnit());
                attachmentCopyRequestDTO.setCopyToAttachmentDTO(copyToRequestDTO);

                long resultAttachmentGrp = 
                        copyDMTemplatesToIP(
                                attachmentCopyRequestDTO, 
                                responseDTO.getMasterBusinessUnit(),
                                responseDTO.getLoginId());
                
                if (resultAttachmentGrp > 0) {
                    inspectionCriteriaDTO.setResultAttachmentGrp(resultAttachmentGrp);
                }
            }
        }
    }
        
    private List<InspectionCriteriaDTO> filterSpecificCriteria(List<IpCriteriaIntfc> ipCriteriaList, Integer lotQty, IpType ipType, String businessUnit, IpSetup ipSetup) throws Exception {
        if (isNull(ipCriteriaList)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipCriteriaList, List.class));
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipCriteriaList.size());
        for (IpCriteriaIntfc ipCriteria : ipCriteriaList) {
            boolean loadThisCrit = true;
            boolean loadCritHidden = false;

            BigDecimal totalQuantity = new BigDecimal(0L);
            if (lotQty != null) {
                totalQuantity = new BigDecimal(lotQty);
            }
            BigDecimal qtyCountPlusOne = new BigDecimal(0L);
            if (ipCriteria.getQuantityCount() != null) {
                totalQuantity = ipCriteria.getQuantityCount().add(new BigDecimal(lotQty));
                qtyCountPlusOne = ipCriteria.getQuantityCount().add(new BigDecimal(1L));
            }
            int qtyCompare = 0;
            int totalQtyCompare = 1;
            int qtyPlusOneCompare = 1;
            if (ipCriteria.getQuantity() != null && ipCriteria.getQuantityCount().intValueExact() != 0) {
                qtyCompare = ((new BigDecimal(0L)).compareTo(ipCriteria.getQuantity()));
                totalQtyCompare = totalQuantity.compareTo(ipCriteria.getQuantity());
                qtyPlusOneCompare = qtyCountPlusOne.compareTo(ipCriteria.getQuantity());
            }

            Date currentDBDate = dateUtils.getCurrentDBDate();
            if (("S".equals(ipCriteria.getPeriodType()) && (!isNull(ipCriteria.getDateNextLoad()) && ipCriteria.getDateNextLoad().after(currentDBDate)))) {
                loadThisCrit = false;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (isNull(ipCriteria.getDateExpires()) || (!isNull(ipCriteria.getDateExpires()) && ipCriteria.getDateExpires().before(currentDBDate))))) {
                loadThisCrit = false; 
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(ipCriteria.getQuantityType())) && (totalQtyCompare == 1))) {
                loadThisCrit = false;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && ("L".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare == 1))) {
                loadThisCrit = false;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && ("P".equals(ipCriteria.getQuantityType())) && (totalQtyCompare <=0))) {
                loadCritHidden = true;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && ("L".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare <=0))) {
                loadCritHidden = true;
            }

            if (loadThisCrit) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, loadCritHidden, ipType, lotQty, businessUnit, ipSetup);
            }
        }
        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadSpecificCriteriaDTO(List<InspectionCriteriaDTO> specificCriteriaDTOList, IpCriteriaIntfc ipCriteria, boolean isHidden, IpType ipType, Integer lotQty, String businessUnit, IpSetup ipSetup) throws Exception {
        if (isNull(ipCriteria)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipCriteria, IpCriteriaIntfc.class));
        }
        
        if (isNull(specificCriteriaDTOList)){
            specificCriteriaDTOList = new ArrayList<>();
        }
        InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
        PropertyHelper.copyProperties(ipCriteria, inspectionCriteriaDTO, PropertyHelper.getNullPropertyNames(ipCriteria));

        inspectionCriteriaDTO.setCritSN(ipCriteria.getCritSn());

        if (isHidden) {
            inspectionCriteriaDTO.setCritType("H");
        } else {
            inspectionCriteriaDTO.setCritType("S");
        }

        inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCriteria.getBusinessUnit());
        inspectionCriteriaDTO.setBusinessUnit(businessUnit);  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
        if ("Y".equals(ipCriteria.getMeasurementReq())) {
            inspectionCriteriaDTO.setMeasurementRequired(true);
        } else {
            inspectionCriteriaDTO.setMeasurementRequired(false);
        }

        inspectionCriteriaDTO.setCritGroupOrder(ipType.getSpecGrpOrd());
        inspectionCriteriaDTO.setCritCodeOrder(ipCriteria.getDisplayOrder());
        inspectionCriteriaDTO.setMinimumDecimalPrecision(ipCriteria.getMinimumDecimalPrecision());
        inspectionCriteriaDTO.setPassQty(0L);
        inspectionCriteriaDTO.setFailQty(0L);
        inspectionCriteriaDTO.setRevision(0L);
        inspectionCriteriaDTO.setInternalCritType("N");
        
        String currentLevel = this.getCurrentLevel(inspectionCriteriaDTO.getPlanCode(), businessUnit, ipSetup);
        String inspectLevel = this.getInspectionLevel(inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, inspectionCriteriaDTO.getInspectionLevel());
        BigDecimal sampleSize = this.getSampleSizeByCalculation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));
        
        inspectionCriteriaDTO.setSampleSize(sampleSize.setScale(0, RoundingMode.UP).longValue());
        
//        inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), lotQty.longValue()).setScale(0, RoundingMode.UP).longValue());
        
        inspectionCriteriaDTO.setInstructionsMTSN(ipCriteria.getInstMtsn());
        inspectionCriteriaDTO.setResultMtsn(0L);
        inspectionCriteriaDTO.setResultAttachmentGrp(0L);

        specificCriteriaDTOList.add(inspectionCriteriaDTO);

        return specificCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadCommonCriteria(List<IpCommCritIntfc> ipCommonCriteriaList, CriteriaType criteriaType, Integer lotQty, IpType ipType, String businessUnit, IpSetup ipSetup) throws Exception {
        if (isNull(ipCommonCriteriaList)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipCommonCriteriaList, List.class));
        }
        if (isNull(criteriaType)){
            throw new IllegalArgumentException(DebugUtility.objToString(criteriaType, CriteriaType.class));
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipCommonCriteriaList.size());
        for (IpCommCritIntfc ipCommCritIntfc : ipCommonCriteriaList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            BeanUtils.copyProperties(inspectionCriteriaDTO, ipCommCritIntfc);

            inspectionCriteriaDTO.setCritSN(0L);
            inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCommCritIntfc.getBusinessUnit());
            inspectionCriteriaDTO.setBusinessUnit(businessUnit);  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
            inspectionCriteriaDTO.setCritType(criteriaType.name());
            inspectionCriteriaDTO.setMeasurementRequired(ipCommCritIntfc.getMeasurementReq().equals("Y"));
            inspectionCriteriaDTO.setMinimumDecimalPrecision(ipCommCritIntfc.getMinimumDecimalPrecision());
            inspectionCriteriaDTO.setCritGroupOrder(deriveCritGroupOrder(criteriaType.name(), ipType));

            inspectionCriteriaDTO.setCritCodeOrder(ipCommCritIntfc.getCritCodeOrder() == null ? 0 : ipCommCritIntfc.getCritCodeOrder());

            inspectionCriteriaDTO.setPassQty(0L);
            inspectionCriteriaDTO.setFailQty(0L);
            inspectionCriteriaDTO.setRevision(0L);

            inspectionCriteriaDTO.setInternalCritType("N");

            String currentLevel = this.getCurrentLevel(inspectionCriteriaDTO.getPlanCode(), businessUnit, ipSetup);
            String inspectLevel = this.getInspectionLevel(inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, inspectionCriteriaDTO.getInspectionLevel());
            BigDecimal sampleSize = this.getSampleSizeByCalculation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));

            inspectionCriteriaDTO.setSampleSize(sampleSize.setScale(0, RoundingMode.UP).longValue());
            
//            inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCommCritIntfc.getPlanCode(), ipCommCritIntfc.getPercentQty(), lotQty.longValue()).setScale(0, RoundingMode.UP).longValue());
            
            inspectionCriteriaDTO.setInstructionsMTSN(ipCommCritIntfc.getInstMtsn());
            inspectionCriteriaDTO.setResultMtsn(0L);
            inspectionCriteriaDTO.setResultAttachmentGrp(0L);

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }

        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadDefaultCriteria(List<IpCriteriaIntfc> ipDefaultCriteriaList, Integer lotQty, IpType ipType, String businessUnit, IpSetup ipSetup) throws Exception {
        if (isNull(ipDefaultCriteriaList)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipDefaultCriteriaList, List.class));
        }
        if (isNull(ipType)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipType, IpType.class));
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipDefaultCriteriaList.size());
        for (IpCriteriaIntfc ipCriteriaIntfc : ipDefaultCriteriaList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            PropertyHelper.copyProperties(ipCriteriaIntfc, inspectionCriteriaDTO, PropertyHelper.getNullPropertyNames(ipCriteriaIntfc));

            inspectionCriteriaDTO.setCritSN(ipCriteriaIntfc.getCritSn());
            inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCriteriaIntfc.getBusinessUnit());
            inspectionCriteriaDTO.setBusinessUnit(businessUnit);  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
            inspectionCriteriaDTO.setCritType("D");
            inspectionCriteriaDTO.setMeasurementRequired(ipCriteriaIntfc.getMeasurementReq().equals("Y"));
            inspectionCriteriaDTO.setMinimumDecimalPrecision(ipCriteriaIntfc.getMinimumDecimalPrecision());
            inspectionCriteriaDTO.setCritGroupOrder(ipType.getSpecGrpOrd());

            inspectionCriteriaDTO.setPassQty(0L);
            inspectionCriteriaDTO.setFailQty(0L);
            inspectionCriteriaDTO.setRevision(0L);

            inspectionCriteriaDTO.setInternalCritType("N");

            String currentLevel = this.getCurrentLevel(inspectionCriteriaDTO.getPlanCode(), businessUnit, ipSetup);
            String inspectLevel = this.getInspectionLevel(inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, inspectionCriteriaDTO.getInspectionLevel());
            BigDecimal sampleSize = this.getSampleSizeByCalculation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));

            inspectionCriteriaDTO.setSampleSize(sampleSize.setScale(0, RoundingMode.UP).longValue());
            
//            inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCriteriaIntfc.getPlanCode(), ipCriteriaIntfc.getPercentQty(), lotQty.longValue()).setScale(0, RoundingMode.UP).longValue());
        
            inspectionCriteriaDTO.setInstructionsMTSN(ipCriteriaIntfc.getInstMtsn());
            inspectionCriteriaDTO.setResultMtsn(0L);
            inspectionCriteriaDTO.setResultAttachmentGrp(0L);

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }

        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> getFAICriteria(Long faiIpsn, String businessUnit, Integer lotQty, IpSetup ipSetup) throws Exception{
        boolean calculateSampling = false;
        List<IpResult> incompleteFAI = inspectionDAO.getIncompleteFAI(businessUnit, faiIpsn);
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList();
        for (IpResult ipResultRecord : incompleteFAI) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
            
            if ("X".equals(ipResultRecord.getCritType())) {
                inspectionCriteriaDTO.setMeasurementRequired(false);
                calculateSampling = true;
            } else if ("S".equals(ipResultRecord.getCritType()) || "D".equals(ipResultRecord.getCritType())){
                IpCriteriaIntfc specificCriteria = inspectionDAO.getCriteria(ipResultRecord.getCritSn(), ipResultRecord.getCritRev(), businessUnit, false);
                if (specificCriteria == null){
                    specificCriteria = inspectionDAO.getCriteria(ipResultRecord.getCritSn(), ipResultRecord.getCritRev(), businessUnit, true);
                }
                if (specificCriteria != null){
                    BeanUtils.copyProperties(inspectionCriteriaDTO, specificCriteria);
                    calculateSampling = true;
                }
            } else {
                IpCommCritIntfc commonCriteria = inspectionDAO.getCriteria(ipResultRecord.getCritCode(), ipResultRecord.getCritRev(), businessUnit, false);
                if (commonCriteria == null){
                    commonCriteria = inspectionDAO.getCriteria(ipResultRecord.getCritCode(), ipResultRecord.getCritRev(), businessUnit, true);                    
                }
                if (commonCriteria != null){
                    BeanUtils.copyProperties(inspectionCriteriaDTO, commonCriteria);
                    calculateSampling = true;
                }
            }

            inspectionCriteriaDTO.setCritSN(ipResultRecord.getCritSn());
            inspectionCriteriaDTO.setCritType(ipResultRecord.getCritType());
            inspectionCriteriaDTO.setCritCode(ipResultRecord.getCritCode());
            inspectionCriteriaDTO.setCritRev(ipResultRecord.getCritRev());
            inspectionCriteriaDTO.setPassQty(0L);
            inspectionCriteriaDTO.setFailQty(0L);
            inspectionCriteriaDTO.setRevision(0L);
            inspectionCriteriaDTO.setResultMtsn(0L);
            inspectionCriteriaDTO.setResultAttachmentGrp(0L);
            inspectionCriteriaDTO.setInternalCritType("U");
            inspectionCriteriaDTO.setCritGroupOrder(ipResultRecord.getCritGroupOrder());
            inspectionCriteriaDTO.setCritCodeOrder(ipResultRecord.getCritCodeOrder());
            inspectionCriteriaDTO.setCp(ipResultRecord.getCp());
            inspectionCriteriaDTO.setCpk(ipResultRecord.getCpk());
            inspectionCriteriaDTO.setStddev(ipResultRecord.getStddev());
            inspectionCriteriaDTO.setMean(ipResultRecord.getMean());
            inspectionCriteriaDTO.setSkillLevel(ipResultRecord.getSkillLevel());
            inspectionCriteriaDTO.setProcessSpec(ipResultRecord.getProcessSpec());
            inspectionCriteriaDTO.setProcessCategory(ipResultRecord.getProcessCategory());
            inspectionCriteriaDTO.setSpecialProcess(ipResultRecord.getSpecialProcess());
            inspectionCriteriaDTO.setCustomerApproval(ipResultRecord.getCustomerApproval());
            inspectionCriteriaDTO.setDefectLocation(ipResultRecord.getDefectLocation());
            inspectionCriteriaDTO.setOriginatingBusinessUnit(ipResultRecord.getOriginatingBusinessUnit());
            inspectionCriteriaDTO.setBusinessUnit(businessUnit);
            
            if (calculateSampling) {
                String currentLevel = this.getCurrentLevel(inspectionCriteriaDTO.getPlanCode(), businessUnit, ipSetup);
                String inspectLevel = this.getInspectionLevel(inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, inspectionCriteriaDTO.getInspectionLevel());
                BigDecimal sampleSize = this.getSampleSizeByCalculation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));

                inspectionCriteriaDTO.setSampleSize(sampleSize.setScale(0, RoundingMode.UP).longValue());
                
//                inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(inspectionCriteriaDTO.getPlanCode(), 
//                        inspectionCriteriaDTO.getPercentQty(), lotQty.longValue()).setScale(0, RoundingMode.UP).longValue());
            }                 

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }

        return inspectionCriteriaDTOList;
    }

    private Long deriveCritGroupOrder(String criteriaType, IpType ipType) {
        if (isNull(criteriaType)){
            throw new IllegalArgumentException(DebugUtility.objToString(criteriaType, String.class));
        }
        if (isNull(ipType)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipType, IpType.class));
        }
        Long result = null;
        switch (criteriaType) {
            case "P":
                result = ipType.getPgrpGrpOrd();
                break;
            case "C":
                result = ipType.getCommGrpOrd();
                break;
            case "R":
                result = ipType.getProcessGrpOrd();
                break;
            case "O":
                result = ipType.getOperationGrpOrd();
                break;
            default:
                //TODO - throw illegal argument exception
                break;
        }
        return result;
    }

    private List<InspectionCriteriaDTO> removeDuplicates(List<InspectionCriteriaDTO> duplicateList) {
        if (isNull(duplicateList)){
            throw new IllegalArgumentException(DebugUtility.objToString(duplicateList, List.class));
        }
        Map<String, InspectionCriteriaDTO> criteriaMap = new HashMap();
        for (InspectionCriteriaDTO inspectionCriteriaDTO : duplicateList) {
            StringBuilder sb = new StringBuilder(128);
            sb.append(inspectionCriteriaDTO.getCritSN());
            sb.append("-");
            sb.append(inspectionCriteriaDTO.getCritCode());
            sb.append("-");
            sb.append(inspectionCriteriaDTO.getBusinessUnit());
            if (!criteriaMap.containsKey(sb.toString())){
                criteriaMap.put(sb.toString(), inspectionCriteriaDTO);
            }
        }
        List<InspectionCriteriaDTO> cleanList = new ArrayList(criteriaMap.values());
        return cleanList;
    }

    private List<InspectionCriteriaDTO> sortCriteria(List<InspectionCriteriaDTO> criteriaList) {
        if (criteriaList != null) {
            Collections.sort(criteriaList, new CriteriaComparator());
        }
        return criteriaList;
    }

    public MemoResponseDTO getMemoText(InspectionMemoRequestDTO inspectionMemoRequestDTO) {
        if (isNull(inspectionMemoRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(inspectionMemoRequestDTO, InspectionMemoRequestDTO.class));
        }
        IpCriteriaIntfc ipCriteria = null;
        IpCommCritIntfc ipCommCrit = null;
        MemoResponseDTO memoResponseDTO = null;

        if ("X".equals(inspectionMemoRequestDTO.getCritType())) {
            memoResponseDTO = memoService.getMemoText(inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), false);
        } else {
            boolean useHistory = false;
            if ("T".equalsIgnoreCase(inspectionMemoRequestDTO.getReqCritApproval()) && (!"D".equalsIgnoreCase(inspectionMemoRequestDTO.getCritType()))) {
                useHistory = true;
            } else {
                if ("S".equals(inspectionMemoRequestDTO.getCritType()) || "D".equals(inspectionMemoRequestDTO.getCritType())) {
                    ipCriteria = inspectionDAO.getCriteria(inspectionMemoRequestDTO.getCritSN(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit());
                } else {
                    ipCommCrit = inspectionDAO.getCriteria(inspectionMemoRequestDTO.getCritCode(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit());
                }
                if (ipCriteria == null && ipCommCrit == null) {
                    useHistory = true;
                } else {
                    useHistory = false;
                }
            }
                memoResponseDTO = memoService.getMemoText(inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), useHistory); 
        }
        return memoResponseDTO;
    }

    public IPInstructionsListResponseDTO getMemoTextlist(IPInstructionsListRequestDTO req) throws Exception {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, IPInstructionsListRequestDTO.class));
        }
        IPInstructionsListResponseDTO response = new IPInstructionsListResponseDTO();
        response.setInstructions(new ArrayList());  //Move to DTO's constructor?
        MemoResponseDTO memoResponse = null;
        IPInstructionsListResponseDTO.InstructionsTextResponse listResponse = null;
        for (InspectionMemoRequestDTO row : req.getInstructions()) {
            memoResponse = getMemoText(row);
            listResponse = new IPInstructionsListResponseDTO.InstructionsTextResponse();
            BeanUtils.copyProperties(listResponse, row);
            listResponse.setText(memoResponse.getText());
            listResponse.setMemoHtml(memoResponse.getMemoHtml());
            response.getInstructions().add(listResponse);
        }
        return response;
    }

    private IpInspectionQuantityDelta calculateInspectionQuantityDelta(SaveInspectionRowRequestDTO saveInspectionRowRequestDTO, IpRecord ipRecord) {
        IpInspectionQuantityDelta response = new IpInspectionQuantityDelta();
        if (!isNull(saveInspectionRowRequestDTO.getQtyAccepted())) {
            BigDecimal qtyAccepted = isNull(ipRecord.getQtyAccepted()) ? BigDecimal.ZERO : ipRecord.getQtyAccepted();
            response.setQtyAcceptedChange(saveInspectionRowRequestDTO.getQtyAccepted().subtract(qtyAccepted));
        }
        if (!isNull(saveInspectionRowRequestDTO.getQtyMrb())) {
            BigDecimal qtyMrb = isNull(ipRecord.getQtyMrb()) ? BigDecimal.ZERO : ipRecord.getQtyMrb();
            response.setQtyMrbChange(saveInspectionRowRequestDTO.getQtyMrb().subtract(qtyMrb));
        }
        if (!isNull(saveInspectionRowRequestDTO.getQtyRejected())) {
            BigDecimal qtyRejected = isNull(ipRecord.getQtyRejected()) ? BigDecimal.ZERO : ipRecord.getQtyRejected();
            response.setQtyRejectedChange(saveInspectionRowRequestDTO.getQtyRejected().subtract(qtyRejected));
        }
        logger.debug("IpInspectionQuantityDelta information is : \n :"+response);
        return response;
    }

    private boolean numResultHasChanged(IpNumResult origNumResult, IpNumResult  modNumResult ) {
        boolean result = false;

        if (!StringUtils.equals(origNumResult.getSerialNum(), modNumResult.getSerialNum())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getMeasurementType(), modNumResult.getMeasurementType())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getAttribute(), modNumResult.getAttribute())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getPiece(), modNumResult.getPiece())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getDataCollection(), modNumResult.getDataCollection())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getActionCode(), modNumResult.getActionCode())) {
            result = true;
        }

        if (!StringUtils.equals(origNumResult.getFindingCode(), modNumResult.getFindingCode())) {
            result = true;
        }

        if (!TipUtils.bigDecimalEquals(origNumResult.getMeasure(), modNumResult.getMeasure())) {
            result = true;
        }

        if (!TipUtils.longEquals(origNumResult.getDisplayNumber(), modNumResult.getDisplayNumber())) {
            result = true;
        }
        
        if ((origNumResult.getDateCapture() == null && modNumResult.getDateCapture() != null) ||
             (origNumResult.getDateCapture() != null && modNumResult.getDateCapture() == null) ||
             (origNumResult.getDateCapture() != null && modNumResult.getDateCapture() != null && origNumResult.getDateCapture().compareTo(modNumResult.getDateCapture()) != 0)) {
            result = true;
        }

        return result;
    }
    
    public void saveInspectionRow(SaveInspectionRowRequestDTO saveInspectionRowRequestDTO) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveInspectionRowRequestDTO.class));
        }
       
        logger.log(Level.DEBUG, "saveInspectionRow Start. Business Unit=" + saveInspectionRowRequestDTO.getBusinessUnit() + " IPSN="+saveInspectionRowRequestDTO.getIpsn());
        logger.log(Level.DEBUG, "saveInspectionRowRequestDTO object : " + saveInspectionRowRequestDTO);
        Date currentDBDate = dateUtils.getCurrentDBDate();
        IpRecord ipRecord = inspectionDAO.getIpRecord(saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getIpsn());
        if (ipRecord == null) {
            logger.debug("saveInspectionRow, Did not find IP Record.");                   
            ipRecord = new IpRecord();
        }
        logger.log(Level.DEBUG, "saveInspectionRow IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting() + " IsSaving="+saveInspectionRowRequestDTO.isIsSaving());
        boolean isIpAlreadyCompleted = ("C".equals(ipRecord.getInspStatus()));
        BigDecimal inspectionQtyToAddOrRemove = new BigDecimal(BigInteger.ZERO);
        if ( !isIpAlreadyCompleted && (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving())) {
            logger.debug("saveInspectionRow Updating IP Record. IP Revision =>" + ipRecord.getRevision()); 
            
            //Determine which disposition quanties have changed.
            IpInspectionQuantityDelta ipInspectionQuantityDelta = calculateInspectionQuantityDelta(saveInspectionRowRequestDTO, ipRecord);
            
            ipRecord.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
            ipRecord.setRevision(ipRecord.getRevision() + 1);
            ipRecord.setInspStatus(saveInspectionRowRequestDTO.getInspStatus());
            ipRecord.setQtyAccepted(saveInspectionRowRequestDTO.getQtyAccepted());
            ipRecord.setQtyMrb(saveInspectionRowRequestDTO.getQtyMrb());
            ipRecord.setQtyRejected(saveInspectionRowRequestDTO.getQtyRejected());  //not used at this time. 
            ipRecord.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
            ipRecord.setInspBy(saveInspectionRowRequestDTO.getInspBy());
            ipRecord.setDateModified(currentDBDate);
            logger.log(Level.DEBUG, "saveInspectionRow setInspStatus IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                ipRecord.setDateCompleted(currentDBDate);
                ipRecord.setInspStatus("C");
            }


            if(saveInspectionRowRequestDTO.getSerialNumbers() != null && !saveInspectionRowRequestDTO.getSerialNumbers().isEmpty()){
                logger.debug("Computing the math related to inspection quantities - Serialized IP");
                for (SerialNumberSaveDTO serialNumberSaveDTO : saveInspectionRowRequestDTO.getSerialNumbers()){
               //     BigDecimal acceptedQty = new BigDecimal(BigInteger.ZERO);
                //    BigDecimal tempQtyDifference = (ipRecord.getQtyAccepted().subtract(saveInspectionRowRequestDTO.getQtyAccepted())).abs();
                //    if(ipRecord.getQtyAccepted().compareTo(saveInspectionRowRequestDTO.getQtyAccepted()) == -1){
                //        acceptedQty = tempQtyDifference;
                //    }else if(ipRecord.getQtyAccepted().compareTo(saveInspectionRowRequestDTO.getQtyAccepted()) == 1){
                //        acceptedQty = BigDecimal.ZERO.subtract(tempQtyDifference);
                //    }
                    boolean isPassed = false;
                    if(serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase("A")){
                        isPassed = true;
                    }
                    if(serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase("A") || serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase("S")){
                        BigDecimal qty = snProcService.quantityToAddOrRemoveForIp(
                            ipRecord.getWorkOrder(), 
                            ipRecord.getOperationCode(), 
                            ((ipRecord.getStepOrder() != null) ? ipRecord.getStepOrder(): 0), 
                            ((ipRecord.getStepOrderSub() != null) ? ipRecord.getStepOrderSub(): 0), 
                            serialNumberSaveDTO.getSerialNum(), 
                            ipRecord.getBusinessUnit(), 
                            isPassed);
                        inspectionQtyToAddOrRemove = inspectionQtyToAddOrRemove.add(qty);
//                        if(isPassed){
//                            inspectionQtyToAddOrRemove = 
//                        }
                    }    
                }
            }else{
                logger.debug("Computing the math related to inspection quantities - NonSerialized IP");
                boolean isPassed = false;
                if(saveInspectionRowRequestDTO.getQtyAccepted() != null || saveInspectionRowRequestDTO.getQtyAccepted().compareTo(BigDecimal.ZERO) > 0){
                    isPassed = true;
                }else{
                    isPassed = false;
                }
                inspectionQtyToAddOrRemove = snProcService.quantityToAddOrRemoveForIp(
                            ipRecord.getWorkOrder(), 
                            ipRecord.getOperationCode(), 
                            ((ipRecord.getStepOrder() != null) ? ipRecord.getStepOrder(): 0), 
                            ((ipRecord.getStepOrderSub() != null) ? ipRecord.getStepOrderSub(): 0), 
                            null, 
                            ipRecord.getBusinessUnit(), 
                            isPassed);
                if(saveInspectionRowRequestDTO.getQtyAccepted() != null || !saveInspectionRowRequestDTO.getQtyAccepted().equals(BigDecimal.ZERO)){
                    if(inspectionQtyToAddOrRemove.equals(BigDecimal.ONE)){
                        inspectionQtyToAddOrRemove = saveInspectionRowRequestDTO.getQtyAccepted();
                    }
                    else if(inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)){
                        inspectionQtyToAddOrRemove = BigDecimal.ZERO;
                    }
                    else if(inspectionQtyToAddOrRemove.equals((BigDecimal.ZERO).subtract(BigDecimal.ONE))){
                        inspectionQtyToAddOrRemove = BigDecimal.ZERO.subtract(saveInspectionRowRequestDTO.getQtyAccepted());
                    }
                }
            }

            logger.log(Level.DEBUG, "saveInspectionRow UpdateIpTransact");
            if(saveInspectionRowRequestDTO.getSerialNumbers() != null && !saveInspectionRowRequestDTO.getSerialNumbers().isEmpty()) {
                for (SerialNumberSaveDTO serialNumberSaveDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                    IpTransact ipTransact = transactionDAO.getIpTransact(saveInspectionRowRequestDTO.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn());
                    if (ipTransact == null) {
                        ipTransact = new IpTransact();
                    }
                    BeanUtils.copyProperties(ipTransact, ipRecord);
                    BeanUtils.copyProperties(ipTransact, serialNumberSaveDTO);
                    ipTransact.setDateTransact(currentDBDate);
                    ipTransact.setMrpStatus(serialNumberSaveDTO.getMrpStatus());
                    ipTransact.setWhoResp(saveInspectionRowRequestDTO.getInspBy());
                    ipTransact.setUidConfirmed("F");
                    transactionDAO.saveIpTransact(ipTransact);
                }
            }

                
            /**if ( saveInspectionRowRequestDTO.isIsCompleting() /*&& !inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)/ ) {
                if (inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)
                        && (ipRecord.getQtyAccepted() != null)
                        && (ipRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) > 0)) {
                    inspectionQtyToAddOrRemove = ipRecord.getQtyAccepted();
                }

                inspectionUtilService.updateWOAndWOOperationStepRecords(
                    ipRecord.getWorkOrder(),
                    ipRecord.getBusinessUnit(),
                    ((saveInspectionRowRequestDTO.getMasterBusinessUnit() != null) ? saveInspectionRowRequestDTO.getMasterBusinessUnit(): ""),
                    ipRecord.getOperationCode(),
                    ((ipRecord.getStepOrder() != null) ? Math.toIntExact(ipRecord.getStepOrder()) : 0),
                    ((ipRecord.getStepOrderSub() != null) ? Math.toIntExact(ipRecord.getStepOrderSub()) : 0),
                    ((!("T".equals(ipRecord.getReinspect()))) && (ipRecord.getQtyAccepted() != null)),
                    inspectionQtyToAddOrRemove,
                    saveInspectionRowRequestDTO.getWhoModified(),
                    currentDBDate); //In Proficy's case, we are sending accepted quantity alone
            }*/
                
            logger.log(Level.DEBUG, "saveInspectionRow prepSaveGHostTrans IsCompleting=" + saveInspectionRowRequestDTO.isIsCompleting());
            logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit BusinessUnit=" + saveInspectionRowRequestDTO.getBusinessUnit());
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " getIpCreateOutboundOnComplete=" + gBusinessUnit.getIpCreateOutboundOnComplete());
                /*if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect()) && ("T".equals(gBusinessUnit.getIpCreateOutboundOnComplete()))) {
                    saveGHostTrans(saveInspectionRowRequestDTO, ipRecord);
                }*/
                //Call ToolUsage service to record tool usage on this completed Inspection.
                RecordToolUsageRequestDTO req = new RecordToolUsageRequestDTO();
                req.setModuleSn(saveInspectionRowRequestDTO.getIpsn());
                req.setWhoModified(saveInspectionRowRequestDTO.getLoginId());
                req.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                req.setMasterBusinessUnit(saveInspectionRowRequestDTO.getMasterBusinessUnit());
                req.setWorkOrder(ipRecord.getWorkOrder());
                req.setPartNumber(ipRecord.getPartNumber());
                req.setOperation(ipRecord.getOperationCode());
                req.setFactoryCode(ipRecord.getFactoryCode());
                req.setLocationCode(ipRecord.getLocation());
                req.setWorkCenter(ipRecord.getWorkCenter());
                req.setProgramCode(ipRecord.getProgramCode());
                req.setProject(ipRecord.getProject());
                req.setStepOrder(ipRecord.getStepOrder());
                req.setStepOrderSub(ipRecord.getStepOrderSub());                
                GContract contract = contractDAO.getContract(ipRecord.getProject(), saveInspectionRowRequestDTO.getBusinessUnit());
                if(!isNull(contract)) {
                    req.setContract(contract.getContract());
                }
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(saveInspectionRowRequestDTO.getLoginId(), saveInspectionRowRequestDTO.getBusinessUnit());
                if(!isNull(acIdsBum)) {
                    req.setDeptNumber(acIdsBum.getDeptNum());
                }
                toolUsageService.updateToolUsageIP(req);
            } else {  //Save inspection but not completing it. 
                logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " getIpCreateOutboundOnUpdate=" + gBusinessUnit.getIpCreateOutboundOnUpdate());
                if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect()) && ("T".equals(gBusinessUnit.getIpCreateOutboundOnUpdate()))) {
                    //Only create G_HOST_TRANS record if a dispostion has changed. 
                    if (ipInspectionQuantityDelta.getQtyAcceptedChange().compareTo(BigDecimal.ZERO) != 0 || ipInspectionQuantityDelta.getQtyMrbChange().compareTo(BigDecimal.ZERO) != 0 || ipInspectionQuantityDelta.getQtyRejectedChange().compareTo(BigDecimal.ZERO) != 0) {
                        saveGHostTrans(saveInspectionRowRequestDTO, ipRecord);
                    }
                }                
            }
        }

        if ( !isIpAlreadyCompleted && saveInspectionRowRequestDTO.isIsCriteriaRowSaving()) {
            for (InspectionSaveCritDTO inspectionSaveCritDTO : saveInspectionRowRequestDTO.getIpCrit()) {
                boolean ipResultChanged = false;
                IpResult ipResult = new IpResult();
                if (!inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    ipResult = inspectionDAO.getIpResult(inspectionSaveCritDTO.getBusinessUnit(), ipRecord.getIpsn(), inspectionSaveCritDTO.getCritCode(), inspectionSaveCritDTO.getCritSN(), inspectionSaveCritDTO.getCritType());
                }
                IpResult origResult = new IpResult();
                PropertyHelper.copyProperties(ipResult, origResult);


                if (inspectionSaveCritDTO.isIsTextRevised() && !inspectionSaveCritDTO.isIsBlankInstRevised()) {
                    long resultMtsn = memoService.saveMemo("IP", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getResult(), inspectionSaveCritDTO.getResultMtsn());
                    inspectionSaveCritDTO.setResultMtsn(resultMtsn);
                    ipResultChanged = true;
                } else {
                    if (inspectionSaveCritDTO.isIsBlankInstRevised()) {
                        long blankInstMtsn = memoService.saveMemo("IP", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getBlankInstructions(), inspectionSaveCritDTO.getBlankInstructionsMTSN());
                        inspectionSaveCritDTO.setBlankInstructionsMTSN(blankInstMtsn);
                        ipResultChanged = true;
                    } else {
                        inspectionSaveCritDTO.setResultMtsn(ipResult.getResultMtsn() == null ? 0 : ipResult.getResultMtsn());  //View does not keep an updated copy of the resultMtsn value.  So overrwite the value from the view.                 
                    }
                }

                BeanUtils.copyProperties(ipResult, inspectionSaveCritDTO);

                if (inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    ipResult.setRevisionDate(null);
                    ipResult.setSampleSize(BigDecimal.ZERO);
                    ipResult.setRevision(0L);
                    ipResult.setAql(BigDecimal.ZERO);
                    ipResult.setPlanCode(null);
                    ipResult.setRejectQty(BigDecimal.ZERO);
                    ipResult.setPercentQty(0L);
                    ipResult.setFaiComplete("F");
                    ipResult.setCp(BigDecimal.ZERO);
                    ipResult.setCpk(BigDecimal.ZERO);
                    ipResult.setMean(BigDecimal.ZERO);
                    ipResult.setStddev(BigDecimal.ZERO);
                    ipResultChanged = true;
                } else {
                    ipResult.setRevisionDate(currentDBDate);
                }

                ipResult.setBlankInstMtsn(inspectionSaveCritDTO.getBlankInstructionsMTSN() == null ? 0 : inspectionSaveCritDTO.getBlankInstructionsMTSN());
                ipResult.setCritSn(inspectionSaveCritDTO.getCritSN());
                ipResult.setIpsn(saveInspectionRowRequestDTO.getIpsn());
                ipResult.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                ipResult.setRevision(ipResult.getRevision() + 1L);
                if (ipResult.getIntCritType() == null){
                    ipResult.setIntCritType("N");
                }
                ipResult.setLoginId(saveInspectionRowRequestDTO.getWhoModified());
                ipResult.setRevisionDate(currentDBDate);
                inspectionSaveCritDTO.setInternalCritType(ipResult.getIntCritType());
                if(ipResult.getOperationStatus() == null && saveInspectionRowRequestDTO.isIsCompleting() ) {
                    ipRecord.setDateCompleted(null);
                    ipRecord.setInspStatus("S");
                    logger.debug("Problematic IPRecord. Record submitted for completing => "+ipRecord +
                            "but unable to complete because the IPResult has no operation/criteria status =>"+ipResult);

                    saveInspectionRowRequestDTO.setMessage("Error occurred : Unable to complete the inspection record. \n " +
                            "Please reload the inspection record and review the status of all the criteria - " +
                            "ensuring all the required information is populated.");
                }
                //inspectionDAO.saveIpResult(ipResult);

                if (inspectionSaveCritDTO.isIsSuppressedCriteriaClearing()) {  //JPC 5/3/16 ID#32409 clear all measurement rows for this suppressed criteria
                    List<IpNumResult> ipNumResultList = inspectionDAO.getIpNumResultByCrit(ipResult.getIpsn(), ipResult.getBusinessUnit(), ipResult.getCritCode(), ipResult.getCritSn(), ipResult.getCritType());
                    for (IpNumResult ipr : ipNumResultList) {
                        //JPC 4/12/17 34601 Do not clear serials or piece.  This breaks 32414
//                        ipr.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
//                        ipr.setPiece(inspectionSaveCritDTO.getPiece());
                        ipr.setAttribute(inspectionSaveCritDTO.getAttribute());
                        ipr.setMeasure(inspectionSaveCritDTO.getMeasure());
                        ipr.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                        ipr.setDateModified(currentDBDate);
                        inspectionDAO.saveIpNumResult(ipr);                       
                    }
                    ipResultChanged = true;
                } else {
                    IpNumResult ipNumResult;
                    if (inspectionSaveCritDTO.isIsNewMeasurement()) {
                        ipNumResult = new IpNumResult();
                    } else {                    
                        ipNumResult = inspectionDAO.getIpNumResult(inspectionSaveCritDTO.getNumResultSn(), inspectionSaveCritDTO.getBusinessUnit());
                        if (ipNumResult == null) {
                            ipNumResult = new IpNumResult();
                        }
                    }
                    IpNumResult origNumResult = new IpNumResult();
                    PropertyHelper.copyProperties(ipNumResult, origNumResult);

                    //todo: if serials, attribute, measure, piece change then:
                    ipNumResult.setDateModified(currentDBDate);
                     //Using spring framework's bean util instead of apache. Do not need to ignore null property from source to destination.
                    org.springframework.beans.BeanUtils.copyProperties(inspectionSaveCritDTO, ipNumResult);

                    if (inspectionSaveCritDTO.isIsNewMeasurement()) {
                        ipNumResult.setNumResultSn(0);
                        ipNumResult.setCritSn(inspectionSaveCritDTO.getCritSN());
                        ipNumResult.setDisplayNumber(inspectionSaveCritDTO.getRowOrder());
                        ipNumResult.setIpsn(saveInspectionRowRequestDTO.getIpsn());
                    }
                    ipNumResult.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                    ipNumResult.setRStatus("A");
                    ipNumResult.setWhoModified(saveInspectionRowRequestDTO.getWhoModified());
                    ipNumResult.setDateModified(currentDBDate);

                    long numResultSn;
                    if ( numResultHasChanged(origNumResult, ipNumResult)) {
                        // only save if we have actually changed
                        numResultSn = inspectionDAO.saveIpNumResult(ipNumResult);
                        ipResultChanged = true;
                    } else {
                        numResultSn = origNumResult.getNumResultSn();
                    }

                    inspectionSaveCritDTO.setNumResultSn(numResultSn);                    
                }

                if (ipResultChanged || !origResult.equals(ipResult)) {
                    inspectionDAO.saveIpResult(ipResult);
                }
            }
        }

        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            if(!isIpAlreadyCompleted) {
                if ( saveInspectionRowRequestDTO.isIsCompleting() /*&& !inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)*/ ) {
                    if (inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)
                            && (ipRecord.getQtyAccepted() != null)
                            && (ipRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) > 0)) {
                        inspectionQtyToAddOrRemove = ipRecord.getQtyAccepted();
                    }

                    List<IpResult> resList = inspectionDAO.getIpResultList(ipRecord.getBusinessUnit(), ipRecord.getIpsn());
                    boolean incompleteCriteriaFound = false;
                    for (IpResult result : resList ) {
                        if (StringUtils.isBlank(result.getOperationStatus())) {
                            incompleteCriteriaFound = true;
                            if(ipRecord.getDateCompleted() != null) {
                                ipRecord.setDateCompleted(null);
                            }
                            if("C".equals(ipRecord.getInspStatus())) {
                                ipRecord.setInspStatus("S");
                            }
                            logger.debug("Problematic IPRecord. Record submitted for completing => "+ipRecord +
                                    "but unable to complete because the IPResult has no operation/criteria status =>"+result);

                            saveInspectionRowRequestDTO.setMessage("Error occurred : Unable to complete the inspection record. \n " +
                                    "Please reload the inspection record and review the status of all the criteria - " +
                                    "ensuring all the required information is populated.");
                        }
                    }
                    if(!incompleteCriteriaFound) {

                        inspectionUtilService.updateWOAndWOOperationStepRecords(
                                ipRecord.getWorkOrder(),
                                ipRecord.getBusinessUnit(),
                                ((saveInspectionRowRequestDTO.getMasterBusinessUnit() != null) ? saveInspectionRowRequestDTO.getMasterBusinessUnit() : ""),
                                ipRecord.getOperationCode(),
                                ((ipRecord.getStepOrder() != null) ? Math.toIntExact(ipRecord.getStepOrder()) : 0),
                                ((ipRecord.getStepOrderSub() != null) ? Math.toIntExact(ipRecord.getStepOrderSub()) : 0),
                                ((!("T".equals(ipRecord.getReinspect()))) && (ipRecord.getQtyAccepted() != null)),
                                inspectionQtyToAddOrRemove,
                                saveInspectionRowRequestDTO.getWhoModified(),
                                currentDBDate); //In Proficy's case, we are sending accepted quantity alone

                        logger.log(Level.DEBUG, "saveInspectionRow UpdateIpTransact");
                        if(saveInspectionRowRequestDTO.getSerialNumbers() != null && !saveInspectionRowRequestDTO.getSerialNumbers().isEmpty()) {
                            for (SerialNumberSaveDTO serialNumberSaveDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                                IpTransact ipTransact = transactionDAO.getIpTransact(saveInspectionRowRequestDTO.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn());
                                //mwi 4/26/2016 #32380 - added check to see if the MRP Status is N.  If it is, we will write the
                                //SnTrans record when the NC is completed.
                                if (ipTransact != null && saveInspectionRowRequestDTO.isIsCompleting() && !"N".equals(ipTransact.getMrpStatus())) {
                                    logger.log(Level.DEBUG, "saveInspectionRow WriteSnTestInspectRecord");
                                    writeSnTestInspectRecord(ipRecord, ipTransact);
                                }
                            }
                        }
                        if(saveInspectionRowRequestDTO.isIsCompleting()) {
                            List<IpTransact> ipTransactionList = transactionDAO.getTransactionList(saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getIpsn());
                            if (ipTransactionList != null) {
                                for (IpTransact ipt : ipTransactionList) {
                                    if (ipt.getSerialNum() != null && ipt.getSerialNum().length() > 0) {
                                        continue;
                                    }
                                    BeanUtils.copyProperties(ipt, ipRecord);
                                    ipt.setDateTransact(currentDBDate);
                                    ipt.setMrpStatus(saveInspectionRowRequestDTO.getQtyMrb().compareTo(BigDecimal.ZERO) <= 0 ? "A" : "N");
                                    ipt.setWhoResp(saveInspectionRowRequestDTO.getInspBy());
                                    ipt.setUidConfirmed("F");
                                    transactionDAO.saveIpTransact(ipt);
                                    //mwi 4/26/2016 #32380 - added check to see if the MRP Status is N.  If it is, we will write the
                                    //SnTrans record when the NC is completed.
                                    if (saveInspectionRowRequestDTO.isIsCompleting() && !"N".equals(ipt.getMrpStatus())) {
                                        logger.log(Level.DEBUG, "saveInspectionRow WriteSnTestInspectRecord");
                                        writeSnTestInspectRecord(ipRecord, ipt);
                                    }
                                }
                            }
                        }

                        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                        logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " getIpCreateOutboundOnComplete=" + gBusinessUnit.getIpCreateOutboundOnComplete());
                        if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect()) && ("T".equals(gBusinessUnit.getIpCreateOutboundOnComplete()))) {
                            saveGHostTrans(saveInspectionRowRequestDTO, ipRecord); //COmpleting IP
                        }
                    }
                }
                inspectionDAO.saveIpRecord(ipRecord);
                logger.debug("IPRecord saved successfully :"+ipRecord);
            }

            logger.debug("saveInspectionRow Attempting to release the record lock in IP");
            RecordLockingResponseDTO recordUnlockDTO = recordLockingService.unLockRecord(saveInspectionRowRequestDTO.getIpsn(), "IP", saveInspectionRowRequestDTO.getWhoModified(), saveInspectionRowRequestDTO.getBusinessUnit());
            if (!recordUnlockDTO.isSuccess()) {
                saveInspectionRowRequestDTO.setMessage(recordUnlockDTO.getMessage());
                saveInspectionRowRequestDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        logger.debug("saveInspectionRow End.");
    }

    // TODO: rjh - this should be refactored to reuse the other 'saveGhostTrans'. 
    public void saveGHostTrans(SaveInspectionRowRequestDTO saveInspectionRowRequestDTO, IpRecord ipRecord) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveInspectionRowRequestDTO.class));
        }
        if (isNull(ipRecord)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipRecord, IpRecord.class));
        }
        
        logger.log(Level.DEBUG, "saveGHostTrans");
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties(inspectionResponseDTO, saveInspectionRowRequestDTO);
        BeanUtils.copyProperties(inspectionResponseDTO, ipRecord);
        inspectionResponseDTO.setOrderNum(ipRecord.getWorkOrder());
        inspectionResponseDTO.setOperation(ipRecord.getOperationCode());
        inspectionResponseDTO.setSubStepOrder(ipRecord.getStepOrderSub());
        List<SerialDTO> snList = new ArrayList();
        SerialDTO sn;
        logger.log(Level.DEBUG, "saveGHostTrans getSerialNumbers");
        for (SerialNumberSaveDTO serialDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
            sn = new SerialDTO();
            sn.setSerialNum(serialDTO.getSerialNum());
            sn.setMrpStatus(serialDTO.getMrpStatus());
            sn.setIpTransactSn(serialDTO.getIpTransactSn());
            snList.add(sn);
        }
        inspectionResponseDTO.setSerialList(snList);

        logger.log(Level.DEBUG, "callsaveGHostTrans");
        saveGHostTrans(inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
    }

    public InsertCommonCriteriaResponseDTO insertCommonCriteria(InsertCommonCriteriaRequestDTO insertCommonCriteriaRequestDTO) throws Exception {
        if (isNull(insertCommonCriteriaRequestDTO) || isNull(insertCommonCriteriaRequestDTO.getIpCrit()) || isNull(insertCommonCriteriaRequestDTO.getLotQty())){
            throw new IllegalArgumentException(DebugUtility.objToString(insertCommonCriteriaRequestDTO, InsertCommonCriteriaRequestDTO.class));
        }
        
        InspectionSaveCritDTO inspectionSaveCritDTO = insertCommonCriteriaRequestDTO.getIpCrit();
        Date currentDBDate = dateUtils.getCurrentDBDate();

        IpResult ipResult = new IpResult();
        BeanUtils.copyProperties(ipResult, inspectionSaveCritDTO);

        ipResult.setRevisionDate(null);
        ipResult.setRevision(1L);
        ipResult.setBlankInstMtsn(0L);
        ipResult.setCritSn(inspectionSaveCritDTO.getCritSN());
        ipResult.setIpsn(insertCommonCriteriaRequestDTO.getIpsn());
        ipResult.setBusinessUnit(inspectionSaveCritDTO.getBusinessUnit());
        ipResult.setIntCritType("N");
        ipResult.setLoginId(inspectionSaveCritDTO.getWhoModified());
        ipResult.setRevisionDate(currentDBDate);
        inspectionSaveCritDTO.setInternalCritType(ipResult.getIntCritType());

        inspectionDAO.saveIpResult(ipResult);

        //Loop based on number of samples. 
        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has 
         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number   
         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.            
         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field. 
         */
        long sampleSize = inspectionSaveCritDTO.getSampleSize() == 0 ? 1 : inspectionSaveCritDTO.getSampleSize();
        List<String> serials = new ArrayList();
        if ("T".equalsIgnoreCase(insertCommonCriteriaRequestDTO.getRequireSerialMeasurements()) && (insertCommonCriteriaRequestDTO.getSerialNumbers().size() == 1 
                || ((insertCommonCriteriaRequestDTO.getSerialNumbers().size() > 1) && (insertCommonCriteriaRequestDTO.getLotQty().compareTo(BigDecimal.valueOf(sampleSize)) == 0)))) {
            for (SerialNumberSaveDTO sn : insertCommonCriteriaRequestDTO.getSerialNumbers()) {
                serials.add(sn.getSerialNum());
            }
            Collections.sort(serials);       
        }          

        InsertCommonCriteriaResponseDTO insertCommonCriteriaResponseDTO = new InsertCommonCriteriaResponseDTO();
        insertCommonCriteriaResponseDTO.setIpCrit(generateRequiredMeasurementRows(inspectionSaveCritDTO, serials, insertCommonCriteriaRequestDTO.getIpsn()));
        return insertCommonCriteriaResponseDTO;
    }

    public void deleteInspectionRow(DeleteInspectionRowRequestDTO dto) throws Exception {
        if (isNull(dto)){
            throw new IllegalArgumentException(DebugUtility.objToString(dto, DeleteInspectionRowRequestDTO.class));
        }
        
        if (dto.isDeleteCriteria()) {
            IpResult ipResult = inspectionDAO.getIpResult(dto.getBusinessUnit(), dto.getIpsn(), dto.getCritCode(), dto.getCritSn(), dto.getCritType());
            List<IpResultAudit> ipResultAuditList = inspectionDAO.getIpResultAudit(dto.getBusinessUnit(), dto.getIpsn(), dto.getCritCode(), dto.getCritRev(), dto.getCritSn(), dto.getCritType());
            inspectionDAO.deleteIpResult(ipResult, ipResultAuditList);

            List<IpNumResult> ipNumResultList = inspectionDAO.getIpNumResultByCrit(dto.getIpsn(), dto.getBusinessUnit(), dto.getCritCode(), dto.getCritSn(), dto.getCritType());
            for (IpNumResult ipr : ipNumResultList) {
                inspectionDAO.deleteIpNumResult(ipr);
            }
        } else {
            IpNumResult ipNumResult = inspectionDAO.getIpNumResult(dto.getNumResultSn(), dto.getBusinessUnit());
            inspectionDAO.deleteIpNumResult(ipNumResult);
            //inspectionDAO.deleteIpNumResult(dto.getBusinessUnit(), dto.getNumResultSn());            
        }
    }

    public BaseDTO writeSnTestInspectRecord(IpRecord ipRecord, IpTransact ipTransact) throws Exception {
        if (isNull(ipRecord) || isNull(ipRecord.getQtyAccepted())){
            throw new IllegalArgumentException(DebugUtility.objToString(ipRecord, IpRecord.class));
        }
        if (isNull(ipTransact)){
            throw new IllegalArgumentException(DebugUtility.objToString(ipTransact, IpTransact.class));
        }
        
        BaseDTO response = null;
        String businessUnit = ipRecord.getBusinessUnit();
//        long ncsn = nonconform.getNcsn();

        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
         if (!"".equals(ipTransact.getSerialNum())) {
                snProcRequestDTO.getSerialnum().add(ipTransact.getSerialNum());
         }
        snProcRequestDTO.setBusinessUnit(businessUnit);
        snProcRequestDTO.setPartNumber(ipRecord.getPartNumber());
        snProcRequestDTO.setWorkOrder(ipRecord.getWorkOrder());
        snProcRequestDTO.setOperationCode(ipRecord.getOperationCode());
        snProcRequestDTO.setWorkCenter(ipRecord.getWorkCenter());
        //mwi 4/26/2016 #32380 added check for Child NCSN.  For failed crit rows, we will write the SnTrans record 
        //out when the NC is completed at which point the reinspect is True for the SnTrans record.  The IpRecord 
        //should not be updated.
        snProcRequestDTO.setReinspect("T".equals(ipRecord.getReinspect()) || ipTransact.getChildNcsn() != null);
        snProcRequestDTO.setStepOrder(ipRecord.getStepOrder());
        snProcRequestDTO.setStepOrderSub(ipRecord.getStepOrderSub());
        if (ipRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 1) {
            snProcRequestDTO.setAccepted(Boolean.TRUE);
        } else {
            snProcRequestDTO.setAccepted(Boolean.FALSE);
        }

        snProcRequestDTO.setHeatCode(ipTransact.getHeatCode());
        snProcRequestDTO.setDateCode(ipTransact.getDateCode());
        snProcRequestDTO.setLotCode(ipTransact.getLotCode());
        snProcRequestDTO.setNcQtyNc(ipTransact.getQuantity());
        snProcRequestDTO.setDateCodeQuantity(ipTransact.getQuantity());
        snProcRequestDTO.setOperator(ipTransact.getWhoResp());
        snProcRequestDTO.setOperationCode(ipRecord.getOperationCode());

// TODO: rjw - scenerio not valid at this time for GE iFrame project, eventually
//       this will need to be implemented, if NC's can be created before the IP
//       IP is closed.
//
//        if ("N".equals(ipTransact.getMrpStatus())) {
//            List<NCLetterDTO> ncLetters = nonconformanceClosureDAO.getNonconformanceLetterInfo(businessUnit, masterBusinessUnit, ncsn);
//            for (NCLetterDTO ncLetter : ncLetters){
//                snProcRequestDTO.setNcnumber(nonconform.getNcnumber());
//                snProcRequestDTO.setNcsn(ncsn);
//                snProcRequestDTO.setNcLetter(ncLetter.getNcLetter());
//                snProcRequestDTO.setDefectCode(dispCode);
//                response = snProcService.executeSnProc(snProcRequestDTO);
//            }
//        } else {
        if ("S".equals(ipTransact.getMrpStatus())) {
            snProcRequestDTO.setDefectCode("IPSCRAP");
        } else {
            snProcRequestDTO.setDefectCode("0");
        }
        response = snProcService.executeSnProc(snProcRequestDTO, false);
//        }

        /*
        Useless until above TODO is completed and code uncommented.
        if (response == null) {
            response = new BaseDTO();
        }
        */
        return response;
    }
    
    //31945 begin
    public long copyDMTemplatesToIP(
            AttachmentCopyRequestDTO request,
            String masterBusinessUnit,
            String loginID) throws Exception {
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, AttachmentCopyRequestDTO.class));
        }
        long attachGrp = 0L; //Long.MIN_VALUE;
        try {
            AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
            AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
            PropertyHelper.copyProperties(attachmentTo, updateRequest, PropertyHelper.getNullPropertyNames(attachmentTo));
            //updateRequest.setUpdateKind(UpdateKind.MoveGroup);
            /**
             * Moving the existing DM template attachments to a new attachment
             * group in DM_GRP_TO_ATTACH table
             */
            //AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest);
            //attachGrp = moveGroupResponse.getAttachmentGrp();

            AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
            List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList(fromCopy);
            DMAttachmentRequestDTO dto = null;
            for (AttachmentResponseDTO attachmentFrom : attachmentsFrom) {

                dto = new DMAttachmentRequestDTO();
                PropertyHelper.copyProperties(attachmentFrom, dto, PropertyHelper.getNullPropertyNames(attachmentFrom));
                dto.setModuleType(fromCopy.getModuleType());
                dto.setrStatus(fromCopy.getrStatus());
                dto.setMasterBusinessUnit(masterBusinessUnit);
                dto.setLoginId(loginID);
                //dto.setDm(attachmentFrom.getDmsn());
                AttachmentResponseDTO attachment = attachmentsDAO.getDMAttachment(dto);
                PropertyHelper.copyProperties(dto, updateRequest, PropertyHelper.getNullPropertyNames(dto));
                updateRequest.setAttachment(attachment.getAttachment());
                updateRequest.setUpdateKind(UpdateKind.Insert);
                updateRequest.setModuleType(attachmentTo.getModuleType());

                updateRequest.setAttachmentGrp(0);
                updateRequest.setStoreDoc("F");
                updateRequest.setDmsn(0L);
                updateRequest.setStoreFile("T");
                updateRequest.setProprietary("F");
                updateRequest.setDmsnBusinessUnit("");
                updateRequest.setDocRev("");
                updateRequest.setDocViewed("F");
        
                AttachmentResponseDTO newInserted = attachmentsDAO.updateAttachment(updateRequest, attachGrp);
                attachGrp = newInserted.getAttachmentGrp();  //First call to updateAttachment will get the new group and we will reuse that group for the next dm template. 
            }
        } catch (Exception ex) {
            logger.error("Error occured while copying DM Templates to IP", ex);
            ex.printStackTrace();
            throw ex;
        }

        return attachGrp;
    }
    //31945 ends
    
    public void writeFAIRecord(IpFirstReceipt req) throws Exception{
        req.setForceFiOnNextR("F");
        req.setRevision(1);
        req.setHardCopy("F");
        req.setFaiScopeMtsn(0L);
        req.setFaiScopeAttachGrp(0L);
        req.setIsFaiScopeTextRevised("F");
        req.setIsFaiAttachmentRevised("F");
        req.setDesignChange("F");
        req.setMfgSources("F");
        req.setMfgProcesses("F");
        req.setMfgInspMethods("F");
        req.setMfgLocation("F");
        req.setToolingMaterials("F");
        req.setNaturalManMadeEvent("F");
        req.setProductionLapse("F");
        req.setCustomerApprovalReq("F");
        req.setCustomerEngEval("F");
        req.setCustomerOversightReq("F");
        req.setFirstDate(dateUtils.getCurrentDBDate());
        req.setDateModified(dateUtils.getCurrentDBDate());
        if ("T".equals(req.getFaiComplete())){
            req.setDateCompleted(dateUtils.getCurrentDBDate());
            req.setCompletedBy(req.getWhoModified());
        }
        inspectionDAO.writeFAIRecord(req);        
    }
}
