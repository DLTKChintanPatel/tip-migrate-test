package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.enums.CriteriaType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaweb.dto.DefectCodeDTO;
import com.tiptech.tipqaweb.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import com.tiptech.tipqaweb.dto.InspectionSaveCritDTO;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import com.tiptech.tipqaweb.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaweb.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaweb.dto.SerialDTO;
import com.tiptech.tipqaweb.dto.SerialNumberSaveDTO;
import com.tiptech.tipqaweb.dto.helper.DTOHelper;
import com.tiptech.tipqaweb.util.CalculationHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Criteria;
import org.hibernate.criterion.Restrictions;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
@Scope("singleton")
public class InspectionService {

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private UserService userService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ItemDAO itemDAO;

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

    final static Logger logger = LogManager.getLogger(MemoService.class);
    
    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception {
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties(inspectionResponseDTO, inspectionListingRequestDTO);

        IpType ipType = inspectionDAO.getLatestIpTypeRevision(inspectionListingRequestDTO.getIpType(), inspectionListingRequestDTO.getBusinessUnit());

        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(inspectionListingRequestDTO.getLoginId(), inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setgSkillsToEmpList(gSkillsToEmpList);

        List<GDefectCodes> gDefectCodeList = inspectionDAO.getDefectCodeList(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getMasterBusinessUnit(), ipType.getUseProcessToDefect(), ipType.getUseDefectLocRel());
        List<DefectCodeDTO> defectCodeDTOList = new ArrayList();
        for (GDefectCodes dto : gDefectCodeList) {
            DefectCodeDTO defectCodeDTO = new DefectCodeDTO();
            defectCodeDTO.setBusinessUnit(dto.getBusinessUnit());
            defectCodeDTO.setDefectCode(dto.getDefectCode());
            defectCodeDTOList.add(defectCodeDTO);
        }
        inspectionResponseDTO.setDefectCodeList(defectCodeDTOList);

        if (inspectionListingRequestDTO.getIpsn() == 0) {
            inspectionResponseDTO = performInitialSave(inspectionResponseDTO, inspectionListingRequestDTO, ipType);
        } else {
            RecordLockingResponseDTO recordLockingResponseDTO = recordLockingService.lockRecord(inspectionListingRequestDTO.getIpsn(), "IP", inspectionListingRequestDTO.getLoginId(), inspectionListingRequestDTO.getBusinessUnit());
            if (recordLockingResponseDTO.isSuccess()) {
                inspectionResponseDTO = getInspectionRecord(inspectionResponseDTO, inspectionListingRequestDTO, ipType);
            } else {
                inspectionResponseDTO.setMessage(recordLockingResponseDTO.getMessage());
            }
        }
        return inspectionResponseDTO;
    }

    private InspectionResponseDTO performInitialSave(InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {
        long mtsn = 0L;
        BigDecimal quantityCount = new BigDecimal(0L);
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentDBDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());
        Boolean isHistorical = null;

        inspectionResponseDTO = createInspection(inspectionResponseDTO, inspectionListingRequestDTO, ipType);
        IpRecord ipRecord = new IpRecord();
        BeanUtils.copyProperties(ipRecord, inspectionResponseDTO);
        ipRecord.setWorkOrder(inspectionResponseDTO.getOrderNum());
        ipRecord.setOperationCode(inspectionResponseDTO.getOperation() == null ? "N/A" : inspectionResponseDTO.getOperation());
        ipRecord.setRStatus("A");
        ipRecord.setWhoModified(inspectionResponseDTO.getLoginId());
        // TODO: RJH - This should all be done in one transaction boundary; however, hibernate is failing to work this way.  This is probably because the relationships in the tables below are not configured in hibernate.
        for (InspectionCriteriaDTO dto : inspectionResponseDTO.getSpecificCriteriaDTOList()) {
            if (!StringUtils.isEmpty(dto.getResult())) {
                mtsn = memoService.saveMemo("IP", dto.getBusinessUnit(), dto.getResult(), 0L);
                dto.setResultMTSN(mtsn);
            }
        }

        inspectionDAO.saveIpRecord(ipRecord);
        List<String> serialStringList = new ArrayList();
        for (SerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
            serialStringList.add(serialDTO.getSerialNum());
        }
        transactionDAO.saveIpTransact(ipRecord, serialStringList);
        inspectionDAO.saveIpRecordToProc(ipRecord, inspectionResponseDTO.getProcessCodeList());

        for (InspectionCriteriaDTO dto : inspectionResponseDTO.getSpecificCriteriaDTOList()) {
            IpCriteriaIntfc ipCriteriaIntfc = null;
            IpResult ipResult = new IpResult();
            ipResult = DTOHelper.inspectionCriteriaDTOToIpResult(ipResult, dto);
            ipResult.setIpsn(ipRecord.getIpsn());
            ipResult.setRevision(1);
            ipResult.setLoginId(dto.getLoginID());
            ipResult.setRevisionDate(null);
            ipResult.setInstAttachmentGrp(dto.getAttachmentGrp());

            if (("S".equals(ipResult.getCritType()) || "H".equals(ipResult.getCritType())) && (!"N".equals(dto.getPeriodType()))) {
                Map criteriaMap = getInitialCriteria(ipResult.getCritSn(), ipResult.getBusinessUnit(), ipResult.getCritRev());
                isHistorical = (Boolean) criteriaMap.get("isHistorical");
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
                    } else if ("Q".equals(ipCriteriaIntfc.getPeriodType())) {
                        if ("P".equals(ipCriteriaIntfc.getQuantityType())) {
                            quantityCount = ipCriteriaIntfc.getQuantityCount().add(ipRecord.getLotQty());
                        } else if ("L".equals(ipCriteriaIntfc.getQuantityType())) {
                            quantityCount = ipCriteriaIntfc.getQuantityCount().add(new BigDecimal(1L));
                            int qtyCompare = quantityCount.compareTo(ipCriteriaIntfc.getQuantity());
                            if (qtyCompare > 0) {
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
                    Instant instant = periodDate.atZone(ZoneId.systemDefault()).toInstant();
                    ipCriteriaIntfc.setDateNextLoad(Date.from(instant));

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

                    IpNumResult ipNumResult = new IpNumResult();
                    BeanUtils.copyProperties(ipNumResult, ipCriteriaIntfc);
                    ipNumResult.setRStatus("A");
                    ipNumResult.setAttribute(null);
                    inspectionDAO.saveIpNumResult(ipNumResult);
                    BeanUtils.copyProperties(dto, ipNumResult);
                }
            }
            inspectionDAO.saveIpResult(ipResult);
        }
        
        saveGHostTrans(inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber());
        
        return inspectionResponseDTO;
    }

    private void saveGHostTrans(InspectionResponseDTO inspectionResponseDTO, long ipsn, String hostOrderNumber) throws IllegalAccessException, InvocationTargetException, Exception {
        GHostTrans gHostTrans = null;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(inspectionResponseDTO.getBusinessUnit());
        if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect())
                && ("N".equals(gBusinessUnit.getIpTransType()) || "B".equals(gBusinessUnit.getIpTransType()))) {
            gHostTrans = inspectionDAO.getGHostTrans(inspectionResponseDTO.getBusinessUnit(), ipsn);
            if (gHostTrans == null) {
                gHostTrans = new GHostTrans();
            }
            BeanUtils.copyProperties(gHostTrans, inspectionResponseDTO);
            gHostTrans.setTranstat("R");
            gHostTrans.setModuleCode("IP");
            gHostTrans.setQaOrderNumber(inspectionResponseDTO.getOrderNum());
            gHostTrans.setQtyAccepted(new BigDecimal(0L));
            gHostTrans.setQtyRejected(new BigDecimal(0L));
            gHostTrans.setQtyScrap(new BigDecimal(0L));
            gHostTrans.setQtyMrb(new BigDecimal(0L));
            gHostTrans.setInspId(ipsn);
            gHostTrans.setInspBy(null);
            gHostTrans.setDateModified(dateUtils.getCurrentSQLDate());
            long gHostTransPk = inspectionDAO.saveGHostTrans(gHostTrans);
            
            for (SerialDTO serialDTO : inspectionResponseDTO.getSerialList()) {
                GHostTransDisp gHostTransDisp = null;
                gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
                if (gHostTransDisp == null) {
                    gHostTransDisp = new GHostTransDisp();
                }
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
                inspectionDAO.saveGHostTransDisp(gHostTransDisp);
            }
        }
    }

    private Map getInitialCriteria(Long critSn, String businessUnit, Long critRev) {
        Map resultMap = new HashMap();
        resultMap.put("isHistorical", false);
        IpCriteriaIntfc ipCriteriaIntfc = inspectionDAO.getCriteria(critSn, critRev, businessUnit);
        if (ipCriteriaIntfc == null) {
            ipCriteriaIntfc = inspectionDAO.getCriteria(critSn, critRev, businessUnit, true);
            if (ipCriteriaIntfc != null) {
                resultMap.put("isHistorical", true);
            }
        }
        resultMap.put("ipCriteriaIntfc", ipCriteriaIntfc);
        return resultMap;
    }

    private InspectionResponseDTO getInspectionRecord(InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {

        IpRecord ipRecord = inspectionDAO.getIpRecord(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
        BeanUtils.copyProperties(inspectionResponseDTO, ipRecord);
        
        if (inspectionResponseDTO.getPartGroup() == null || inspectionResponseDTO.getCommRefNum() == null) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(inspectionResponseDTO.getPartNumber(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getMasterBusinessUnit());
            if (StringUtils.isEmpty(inspectionResponseDTO.getPartGroup())) {
                inspectionResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            }
            if (StringUtils.isEmpty(inspectionResponseDTO.getCommRefNum())) {
                inspectionResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            }
        }
        
        // loading serial numbers
        List<IpTransact> ipTransactionList = transactionDAO.getTransactionList(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
        for (IpTransact ipTransact : ipTransactionList) {
            SerialDTO serialDTO = new SerialDTO();
            serialDTO.setDateTransact(ipTransact.getDateTransact());
            serialDTO.setIpTransactSn(ipTransact.getIpTransactSn());
            serialDTO.setMrpStatus(ipTransact.getMrpStatus());
            serialDTO.setSerialNum(ipTransact.getSerialNum());
            inspectionResponseDTO.getSerialList().add(serialDTO);
        }

        // load existing ip criteria
        List<IpResult> ipResultList = inspectionDAO.getIpResultList(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
        inspectionResponseDTO.setSpecificCriteriaDTOList(transformIpResults(ipResultList, ipType, inspectionListingRequestDTO.getLotQty()));

        return inspectionResponseDTO;
    }

    private List<InspectionCriteriaDTO> transformIpResults(List<IpResult> ipResultList, IpType ipType, Integer lotQty) throws IllegalAccessException, InvocationTargetException {
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList();
        for (IpResult ipResult : ipResultList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
            IpCriteriaIntfc ipCriteria = null;

            BeanUtils.copyProperties(inspectionCriteriaDTO, ipResult);

            inspectionCriteriaDTO.setPk(ipResult.getIpResultPk());
            inspectionCriteriaDTO.setLoginID(ipResult.getLoginId());
            inspectionCriteriaDTO.setCritGroupOrder(ipType.getSpecGrpOrd());
            inspectionCriteriaDTO.setCritSN(ipResult.getCritSn());
            
            inspectionCriteriaDTO.setAttachmentGrp(ipResult.getInstAttachmentGrp());

            // get Memo Text
            if (!Objects.isNull(inspectionCriteriaDTO.getResultMTSN()) && inspectionCriteriaDTO.getResultMTSN() != 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                memoRequestDTO.setModuleType("IP");
                memoRequestDTO.setrStatus("A");

                memoRequestDTO.setMtsn(inspectionCriteriaDTO.getResultMTSN());
                inspectionCriteriaDTO.setResult(memoService.getMemoText(memoRequestDTO, inspectionCriteriaDTO.getBusinessUnit(), true).getText());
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
            } else if ("S".equals(ipResult.getCritType()) || "D".equals(ipResult.getCritType())) {
                ipCriteria = inspectionDAO.getCriteria(ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getBusinessUnit());
                if (ipCriteria == null) {
                    ipCriteria = inspectionDAO.getCriteria(ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getBusinessUnit(), true);
                }
            } else {
                ipCriteria = inspectionDAO.getCriteria(ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getBusinessUnit());
                if (ipCriteria == null) {
                    ipCriteria = inspectionDAO.getCriteria(ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getBusinessUnit(), true);
                }
            }

            if (ipCriteria != null) {
                inspectionCriteriaDTO.setCritDesc(ipCriteria.getCritDesc());
                inspectionCriteriaDTO.setInstructionsMTSN(ipCriteria.getInstMtsn());
                inspectionCriteriaDTO.setSpecMin(ipCriteria.getSpecMin());
                inspectionCriteriaDTO.setTarget(ipCriteria.getTarget());
                inspectionCriteriaDTO.setSpecMax(ipCriteria.getSpecMax());
                inspectionCriteriaDTO.setMeasurementRequired(ipCriteria.getMeasurementReq().equals("T") ? true : false);
                inspectionCriteriaDTO.setToleranceType(ipCriteria.getToleranceType());
                inspectionCriteriaDTO.setMeasurementType(ipCriteria.getMeasurementType());
                inspectionCriteriaDTO.setPreloadQtyType(ipCriteria.getPreloadQtyType());
                inspectionCriteriaDTO.setNumberRowsPerPiece(ipCriteria.getNumberRowsPerPiece());
                inspectionCriteriaDTO.setAttachmentGrpViewable(ipCriteria.getAttachmentGrpViewable());
                BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), new Long(lotQty.longValue()));
                inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                if ("S".equals(ipResult.getCritType())) {
                    inspectionCriteriaDTO.setPeriodType(ipCriteria.getPeriodType());
                }
            }
            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }
        // remove duplicate entries
        inspectionCriteriaDTOList = removeDuplicates(inspectionCriteriaDTOList);
        
        // Add measurements
        List<IpNumResult> ipNumResultList = null;
        if (ipResultList!= null && ipResultList.size() > 0) {
            IpResult firstIpResult = ipResultList.get(0);
            ipNumResultList = inspectionDAO.getIpNumResultByIPSN(firstIpResult.getIpsn(), firstIpResult.getBusinessUnit());
        }
        List<InspectionCriteriaDTO> criteriaAndMeasurementCombinedList = new ArrayList();
        for (InspectionCriteriaDTO inspectionCriteriaDTO: inspectionCriteriaDTOList) {
            boolean measurementWasFound = false;
            for (IpNumResult ipNumResult : ipNumResultList) {
                if (inspectionCriteriaDTO.getCritCode().equals(ipNumResult.getCritCode())) {
                    measurementWasFound = true;
                    InspectionCriteriaDTO inspectionCriteriaWithMeasurementDTO = new InspectionCriteriaDTO();
                    BeanUtils.copyProperties(inspectionCriteriaWithMeasurementDTO, inspectionCriteriaDTO);
                    BeanUtils.copyProperties(inspectionCriteriaWithMeasurementDTO, ipNumResult);
                    criteriaAndMeasurementCombinedList.add(inspectionCriteriaWithMeasurementDTO);
                }
            }
            if (!measurementWasFound) {
                criteriaAndMeasurementCombinedList.add(inspectionCriteriaDTO);
            }
        }
        return criteriaAndMeasurementCombinedList;
    }

    private InspectionResponseDTO createInspection(InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {
        List<InspectionCriteriaDTO> criteriaDTOList = new ArrayList();

        IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpSetup(ipSetup);

        inspectionResponseDTO.setIpTypeObj(ipType);
        inspectionResponseDTO.setTypeRev(ipType.getTypeRev());

//        Map securityGroupMap = inspectionListingRequestDTO.getSecurityGroupMap();
        
        String allowIpUseCriteriaStatus = inspectionListingRequestDTO.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus(); 
//(String) securityGroupMap.get("securityGroupMap");
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatus(inspectionListingRequestDTO.getBusinessUnit(), allowIpUseCriteriaStatus);
        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(inspectionListingRequestDTO.getOrderNum(), inspectionListingRequestDTO.getBusinessUnit());
        if (gWorkOrders == null) {
            throw new Exception ("USETHISMESSAGE: This Business Unit and Work Order is invalid " + inspectionListingRequestDTO.getBusinessUnit() + " " +inspectionListingRequestDTO.getOrderNum());
        }
        BeanUtils.copyProperties(inspectionResponseDTO, gWorkOrders);
        inspectionResponseDTO.setOrderNum(gWorkOrders.getWorkOrder());
        inspectionResponseDTO.setDueDate(gWorkOrders.getSchCompleteDate());
        inspectionResponseDTO.setOrderDate(gWorkOrders.getJobdate());
        inspectionResponseDTO.setPartPlanner(gWorkOrders.getPlanner());
        inspectionResponseDTO.setCustomerNumber(gWorkOrders.getCustomerId());

        GItemMaster gItemMaster = itemDAO.getItemMaster(gWorkOrders.getPartNumber(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getMasterBusinessUnit());
        if (gItemMaster != null) {
            inspectionResponseDTO.setPartGroup(gItemMaster.getPartGroup());
            inspectionResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
            inspectionResponseDTO.setPartCriticalityCode(gItemMaster.getPartCriticalityCode());
            //todo: set part description
        }

        inspectionResponseDTO.setInspStatus("S");
        inspectionResponseDTO.setFromHost("F");
        inspectionResponseDTO.setIsSerialized("T");
        inspectionResponseDTO.setSerializedFrmHst("F");
        inspectionResponseDTO.setIsLotControlled("F");
        inspectionResponseDTO.setLotResultMtsn(0L);

        for (String serialNum : inspectionListingRequestDTO.getSerials()) {
            SerialDTO serialDTO = new SerialDTO();
            BeanUtils.copyProperties(serialDTO, inspectionResponseDTO);
            serialDTO.setSerialNum(serialNum);
            inspectionResponseDTO.getSerialList().add(serialDTO);
        }

        if (inspectionListingRequestDTO.getProcessCodes() != null) {
            Collections.addAll(inspectionResponseDTO.getProcessCodeList(), inspectionListingRequestDTO.getProcessCodes());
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

        Long stepOrder = inspectionListingRequestDTO.getStepOrder() == null ? null : new Long(inspectionListingRequestDTO.getStepOrder());
        Long subStepOrder = inspectionListingRequestDTO.getSubStepOrder() == null ? null : new Long(inspectionListingRequestDTO.getSubStepOrder());
        List<IpCriteriaIntfc> ipCriteriaList = inspectionDAO.getSpecificCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getLotQty(), inspectionListingRequestDTO.getBusinessUnit(), gWorkOrders.getPartNumber(), inspectionListingRequestDTO.getOperation(), gWorkOrders.getCustomerId(),
                stepOrder, subStepOrder, gWorkOrders.getPartRevision(), gWorkOrders.getHostOrganization(), inspectionListingRequestDTO.getMasterBusinessUnit(), inspectionListingRequestDTO.getLoginId(), ipSetup.getReqCritApproval(), ipSetup.getCleanDfltKeyValue());
        criteriaDTOList = filterSpecificCriteria(ipCriteriaList, inspectionListingRequestDTO.getLotQty(), ipType);

        List<IpCriteriaIntfc> ipCommonCriteria = new ArrayList();
        for (CriteriaType criteriaType : CriteriaType.values()) {
            List<IpCriteriaIntfc> criteriaFromThisPass = new ArrayList();
            criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getOperation(),
                    inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionListingRequestDTO.getCommRefNum(),
                    inspectionListingRequestDTO.getPartGroup(), true));

            criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), null,
                    inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionListingRequestDTO.getCommRefNum(),
                    inspectionListingRequestDTO.getPartGroup()));

            ipCommonCriteria.addAll(criteriaFromThisPass);
            criteriaDTOList.addAll(loadCommonCriteria(ipCommonCriteria, criteriaType, inspectionListingRequestDTO.getLotQty(), ipType));
        }

        if ((criteriaDTOList == null || criteriaDTOList.isEmpty()) && ("T".equals(ipType.getUseDefIfnoCrit()))) {
            List<IpCriteriaIntfc> defaultCriteriaList = new ArrayList();
            String businessUnitForCriteria = new String();
            if ((inspectionListingRequestDTO.getMasterBusinessUnit() == null) || (inspectionListingRequestDTO.getMasterBusinessUnit().trim().length() == 0)) {
                businessUnitForCriteria = inspectionListingRequestDTO.getBusinessUnit();
            } else {
                businessUnitForCriteria = inspectionListingRequestDTO.getMasterBusinessUnit();
            }
            defaultCriteriaList = inspectionDAO.getDefaultCriteria(businessUnitForCriteria);
            criteriaDTOList.addAll(loadDefaultCriteria(defaultCriteriaList, inspectionListingRequestDTO.getLotQty(), ipType));
        }

        criteriaDTOList = removeDuplicates(criteriaDTOList);
        inspectionResponseDTO.setSpecificCriteriaDTOList(criteriaDTOList);

        return inspectionResponseDTO;
    }

    private List<InspectionCriteriaDTO> filterSpecificCriteria(List<IpCriteriaIntfc> ipCriteriaList, Integer lotQty, IpType ipType) throws Exception {
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipCriteriaList.size());
        for (IpCriteriaIntfc ipCriteria : ipCriteriaList) {
            
            boolean loadThisCrit = true;
            boolean loadCritHidden = false;

            int qtyCompare = ipCriteria.getQuantity().compareTo(new BigDecimal(0L));

            BigDecimal totalQuantity = ipCriteria.getQuantityCount().add(new BigDecimal(lotQty));
            
            int totalQtyCompare = totalQuantity.compareTo(ipCriteria.getQuantity());

            BigDecimal qtyCountPlusOne = ipCriteria.getQuantityCount().add(new BigDecimal(1L));
            int qtyPlusOneCompare = qtyCountPlusOne.compareTo(ipCriteria.getQuantity());
            Date currentDBDate = dateUtils.getCurrentDBDate();
            if (("S".equals(ipCriteria.getPeriodType()) && (ipCriteria.getDateNextLoad().after(currentDBDate)))) {
                loadThisCrit = false;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (ipCriteria.getDateExpires().before(currentDBDate)))) {
                loadThisCrit = false;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(ipCriteria.getQuantityType())) && (totalQtyCompare == 1))) {
                loadThisCrit = false;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && ("L".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare == 1))) {
                loadThisCrit = false;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && ("P".equals(ipCriteria.getQuantityType())) && (qtyCompare == 1))) {
                loadCritHidden = true;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && ("L".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare == -1))) {
                loadCritHidden = true;
            }

            if (loadThisCrit) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, loadCritHidden, ipType, lotQty);
            }
        }
        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadSpecificCriteriaDTO(List<InspectionCriteriaDTO> specificCriteriaDTOList, IpCriteriaIntfc ipCriteria, boolean isHidden, IpType ipType, Integer lotQty) throws Exception {
        InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
        BeanUtils.copyProperties(inspectionCriteriaDTO, ipCriteria);

        inspectionCriteriaDTO.setCritSN(ipCriteria.getPk());

        if (isHidden) {
            inspectionCriteriaDTO.setCritType("H");
        } else {
            inspectionCriteriaDTO.setCritType("D");
        }

        inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCriteria.getBusinessUnit());
        if ("Y".equals(ipCriteria.getMeasurementReq())) {
            inspectionCriteriaDTO.setMeasurementRequired(true);
        } else {
            inspectionCriteriaDTO.setMeasurementRequired(true);
        }

        inspectionCriteriaDTO.setCritGroupOrder(ipType.getSpecGrpOrd());
        inspectionCriteriaDTO.setPassQty(0L);
        inspectionCriteriaDTO.setFailQty(0L);
        inspectionCriteriaDTO.setRevision(0L);
        inspectionCriteriaDTO.setInternalCritType("N");
        inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), lotQty.longValue()).longValue());

        specificCriteriaDTOList.add(inspectionCriteriaDTO);

        return specificCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadCommonCriteria(List<IpCriteriaIntfc> ipCommonCriteriaList, CriteriaType criteriaType, Integer lotQty, IpType ipType) throws Exception {
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipCommonCriteriaList.size());
        for (IpCriteriaIntfc ipCriteriaIntfc : ipCommonCriteriaList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            BeanUtils.copyProperties(inspectionCriteriaDTO, ipCriteriaIntfc);

            inspectionCriteriaDTO.setCritSN(ipCriteriaIntfc.getPk());
            inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCriteriaIntfc.getBusinessUnit());
            inspectionCriteriaDTO.setCritType(criteriaType.name());
            inspectionCriteriaDTO.setMeasurementRequired(ipCriteriaIntfc.getMeasurementReq().equals("Y") ? true : false);

            inspectionCriteriaDTO.setCritGroupOrder(deriveCritGroupOrder(criteriaType.name(), ipType));

            inspectionCriteriaDTO.setPassQty(0L);
            inspectionCriteriaDTO.setFailQty(0L);
            inspectionCriteriaDTO.setRevision(0L);

            inspectionCriteriaDTO.setInternalCritType("N");

            inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCriteriaIntfc.getPlanCode(), ipCriteriaIntfc.getPercentQty(), lotQty.longValue()).longValue());

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }

        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadDefaultCriteria(List<IpCriteriaIntfc> ipDefaultCriteriaList, Integer lotQty, IpType ipType) throws Exception {
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList(ipDefaultCriteriaList.size());
        for (IpCriteriaIntfc ipCriteriaIntfc : ipDefaultCriteriaList) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            BeanUtils.copyProperties(inspectionCriteriaDTO, ipCriteriaIntfc);

            inspectionCriteriaDTO.setCritSN(ipCriteriaIntfc.getPk());
            inspectionCriteriaDTO.setOriginatingBusinessUnit(ipCriteriaIntfc.getBusinessUnit());
            inspectionCriteriaDTO.setCritType("D");
            inspectionCriteriaDTO.setMeasurementRequired(ipCriteriaIntfc.getMeasurementReq().equals("Y") ? true : false);

            inspectionCriteriaDTO.setCritGroupOrder(ipType.getSpecGrpOrd());

            inspectionCriteriaDTO.setPassQty(0L);
            inspectionCriteriaDTO.setFailQty(0L);
            inspectionCriteriaDTO.setRevision(0L);

            inspectionCriteriaDTO.setInternalCritType("N");

            inspectionCriteriaDTO.setSampleSize(CalculationHelper.calculateSamplingValues(ipCriteriaIntfc.getPlanCode(), ipCriteriaIntfc.getPercentQty(), lotQty.longValue()).longValue());

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }

        return inspectionCriteriaDTOList;
    }

    private Long deriveCritGroupOrder(String criteriaType, IpType ipType) {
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
        Map<String, InspectionCriteriaDTO> criteriaMap = new HashMap();
        for (InspectionCriteriaDTO inspectionCriteriaDTO : duplicateList) {
            StringBuilder sb = new StringBuilder(128);
            sb.append(inspectionCriteriaDTO.getCritSN());
            sb.append("-");
            sb.append(inspectionCriteriaDTO.getCritCode());
            sb.append("-");
            sb.append(inspectionCriteriaDTO.getBusinessUnit());
            criteriaMap.put(sb.toString(), inspectionCriteriaDTO);
        }
        List<InspectionCriteriaDTO> cleanList = new ArrayList(criteriaMap.values());
        return cleanList;
    }

    public MemoResponseDTO getMemoText(InspectionMemoRequestDTO inspectionMemoRequestDTO) {
        IpCriteriaIntfc ipCriteria = null;
        boolean useHistory = false;
        MemoResponseDTO memoResponseDTO = null;

        if ("X".equals(inspectionMemoRequestDTO.getCritType())) {
            // Do nothing
        } else {
            if ("S".equals(inspectionMemoRequestDTO.getCritType()) || "D".equals(inspectionMemoRequestDTO.getCritType())) {
                ipCriteria = inspectionDAO.getCriteria(inspectionMemoRequestDTO.getCritSN(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit());
            } else {
                ipCriteria = inspectionDAO.getCriteria(inspectionMemoRequestDTO.getCritCode(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit());
            }
        }
        if (ipCriteria == null) {
            useHistory = true;
        } else {
            useHistory = false;
        }
        memoResponseDTO = memoService.getMemoText(inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), useHistory);

        return memoResponseDTO;
    }

    public void saveInspectionRow(SaveInspectionRowRequestDTO saveInspectionRowRequestDTO) throws IllegalAccessException, InvocationTargetException, Exception {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        IpRecord ipRecord = inspectionDAO.getIpRecord(saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getIpsn());
        if (ipRecord == null) {
            ipRecord = new IpRecord();
        }
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            ipRecord.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
            ipRecord.setDateModified(currentDBDate);
            ipRecord.setRevision(ipRecord.getRevision() + 1L);
            ipRecord.setInspStatus(saveInspectionRowRequestDTO.getInspStatus());
            ipRecord.setQtyAccepted(saveInspectionRowRequestDTO.getQtyAccepted());
            ipRecord.setQtyRejected(saveInspectionRowRequestDTO.getQtyRejected());
            ipRecord.setWhoModified(saveInspectionRowRequestDTO.getLoginId());
            ipRecord.setRevision(saveInspectionRowRequestDTO.getRevision());
            if (saveInspectionRowRequestDTO.isIsCompleting()) {
                ipRecord.setDateCompleted(currentDBDate);
            }
            inspectionDAO.saveIpRecord(ipRecord);
        }
        if (saveInspectionRowRequestDTO.isIsCompleting()) {
            for (SerialNumberSaveDTO serialNumberSaveDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                IpTransact ipTransact = transactionDAO.getIpTransact(saveInspectionRowRequestDTO.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn());
                if (ipTransact == null) {
                    ipTransact = new IpTransact();
                }
                BeanUtils.copyProperties(ipTransact, ipRecord);
                BeanUtils.copyProperties(ipTransact, serialNumberSaveDTO);
                ipTransact.setDateTransact(currentDBDate);
                ipTransact.setMrpStatus(serialNumberSaveDTO.getMrpStatus());
                ipTransact.setUidConfirmed("F");
                transactionDAO.saveIpTransact(ipTransact);
            }
        }
        saveGHostTrans(saveInspectionRowRequestDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getWorkOrder(), ipRecord.getDateCompleted());

        if (saveInspectionRowRequestDTO.isIsCriteriaRowSaving()) {
            for (InspectionSaveCritDTO inspectionSaveCritDTO : saveInspectionRowRequestDTO.getIpCrit()) {
                IpResult ipResult = new IpResult();
                if (inspectionSaveCritDTO.isIsNewCriteriaRow()) {
                    ipResult.setRevisionDate(null);
                } else {
                    ipResult = inspectionDAO.getIpResult(inspectionSaveCritDTO.getBusinessUnit(), ipRecord.getIpsn(), inspectionSaveCritDTO.getCritCode(), inspectionSaveCritDTO.getCritRev(), inspectionSaveCritDTO.getCritSN());
                    ipResult.setRevisionDate(currentDBDate);
                }
                BeanUtils.copyProperties(ipResult, inspectionSaveCritDTO);
                ipResult.setIpsn(saveInspectionRowRequestDTO.getIpsn());
                ipResult.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                ipResult.setOriginatingBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                ipResult.setRevision(1L);
                ipResult.setIntCritType("N");
                //ipResult.setInstAttachmentGrp(0L);
                //ipResult.setResultAttachmentGrp(0L);
                inspectionDAO.saveIpResult(ipResult);

                if (inspectionSaveCritDTO.isIsTextRevised() && !inspectionSaveCritDTO.isIsBlankInstRevised()) {
                    long resultMtsn = memoService.saveMemo("IP", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getResult(), inspectionSaveCritDTO.getResultMTSN());
                    inspectionSaveCritDTO.setResultMTSN(resultMtsn);
                }
                if (inspectionSaveCritDTO.isIsBlankInstRevised()) {
                    long resultMtsn = memoService.saveMemo("IP", saveInspectionRowRequestDTO.getBusinessUnit(), inspectionSaveCritDTO.getResult(), 0L);
                    inspectionSaveCritDTO.setResultMTSN(resultMtsn);
                }

                IpNumResult ipNumResult = inspectionDAO.getIpNumResult(inspectionSaveCritDTO.getNumResultSn(), inspectionSaveCritDTO.getBusinessUnit());
                if (ipNumResult == null) {
                    ipNumResult = new IpNumResult();
                }
                if (inspectionSaveCritDTO.isIsNewMeasurement()) {
                    ipNumResult.setDateModified(currentDBDate);
                } else {
                    ipNumResult = inspectionDAO.getIpNumResult(inspectionSaveCritDTO.getNumResultSn(), inspectionSaveCritDTO.getBusinessUnit());
                }
                BeanUtils.copyProperties(ipNumResult, inspectionSaveCritDTO);
                ipNumResult.setRStatus("A");
                ipNumResult.setWhoModified(null);
                ipNumResult.setDateModified(null);
                long numResultSn = inspectionDAO.saveIpNumResult(ipNumResult);
                inspectionSaveCritDTO.setNumResultSn(numResultSn);
            }
        }
        if (saveInspectionRowRequestDTO.isIsCompleting() || saveInspectionRowRequestDTO.isIsSaving()) {
            logger.info("Attempting to release the record lock in IP");
            RecordLockingResponseDTO recordUnlockDTO = recordLockingService.unLockRecord(saveInspectionRowRequestDTO.getIpsn(), "IP", saveInspectionRowRequestDTO.getLoginId(), saveInspectionRowRequestDTO.getBusinessUnit());
            if (!recordUnlockDTO.isSuccess()) {
                throw new Exception(recordUnlockDTO.getMessage());
            }
        }
    }

    // TODO: rjh - this should be refactored to reuse the other 'saveGhostTrans'. 
    private void saveGHostTrans(SaveInspectionRowRequestDTO saveInspectionRowRequestDTO, long ipsn, String hostOrderNumber, String orderNumber, Date dateCompleted) throws IllegalAccessException, InvocationTargetException, Exception {
        GHostTrans gHostTrans = null;
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
        if ("T".equals(gBusinessUnit.getActivateOutboundIpInspect())
                && ("C".equals(gBusinessUnit.getIpTransType()) || "B".equals(gBusinessUnit.getIpTransType()))) {
            gHostTrans = inspectionDAO.getGHostTrans(saveInspectionRowRequestDTO.getBusinessUnit(), saveInspectionRowRequestDTO.getIpsn());
            if (gHostTrans == null) {
                gHostTrans = new GHostTrans();
            }
            BeanUtils.copyProperties(gHostTrans, saveInspectionRowRequestDTO);
            gHostTrans.setTranstat("R");
            gHostTrans.setModuleCode("IP");
            gHostTrans.setQaOrderNumber(orderNumber);
            gHostTrans.setQtyScrap(new BigDecimal(0L));
            gHostTrans.setQtyMrb(new BigDecimal(0L));
            gHostTrans.setInspId(ipsn);
            gHostTrans.setInspBy(null);
            gHostTrans.setDateCompleted(dateCompleted);
            gHostTrans.setOpControlInspection("F");
            gHostTrans.setOpControlManufacturing("F");
            gHostTrans.setOpControlOsp("F");
            inspectionDAO.saveGHostTrans(gHostTrans);

            for (SerialNumberSaveDTO serialDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                GHostTransDisp gHostTransDisp = null;
                gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
                if (gHostTransDisp == null) {
                    gHostTransDisp = new GHostTransDisp();
                }
                gHostTransDisp.setTranstat("R");
                gHostTransDisp.setModuleCode("IP");
                gHostTransDisp.setHostInspId(ipsn);
                gHostTransDisp.setDisposition(serialDTO.getMrpStatus());
                gHostTransDisp.setQuantity(new BigDecimal(1L));
                gHostTransDisp.setBusinessUnit(saveInspectionRowRequestDTO.getBusinessUnit());
                gHostTransDisp.setQaOrderNumber(orderNumber);
                gHostTransDisp.setSerialNum(serialDTO.getSerialNum());
                gHostTransDisp.setHostOrderNumber(hostOrderNumber);
                inspectionDAO.saveGHostTransDisp(gHostTransDisp);
            }
        }
    }

    public void deleteInspectionRow(DeleteInspectionRowRequestDTO dto) throws Exception {
        inspectionDAO.deleteIpNumResult(dto.getBusinessUnit(), dto.getNumResultSn());
        inspectionDAO.deleteIpResult(dto.getBusinessUnit(), dto.getIpsn(), dto.getCritCode(), dto.getCritRev(), dto.getCritSn());
    }
}
