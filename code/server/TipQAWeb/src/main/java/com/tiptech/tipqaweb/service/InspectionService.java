package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.enums.CriteriaType;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import com.tiptech.tipqaweb.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaweb.dto.SerialDTO;
import com.tiptech.tipqaweb.util.CalculationHelper;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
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

    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception {
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();

        BeanUtils.copyProperties(inspectionResponseDTO, inspectionListingRequestDTO);

        IpType ipType = inspectionDAO.getLatestIpTypeRevision(inspectionListingRequestDTO.getIpType(), inspectionListingRequestDTO.getBusinessUnit());

        if (inspectionListingRequestDTO.getIpsn() == 0) {
            inspectionResponseDTO = createInspection(inspectionResponseDTO, inspectionListingRequestDTO, ipType);
            IpRecord ipRecord = new IpRecord();
            BeanUtils.copyProperties(ipRecord, inspectionResponseDTO);
            ipRecord.setWorkOrder(inspectionResponseDTO.getOrderNum());
            ipRecord.setOperationCode(inspectionResponseDTO.getOperation() == null ? "N/A" : inspectionResponseDTO.getOperation());
            ipRecord.setRStatus("A");
            ipRecord.setWhoModified(inspectionResponseDTO.getLoginId());
             // TODO: RJH - This should all be done in one transaction boundary; however, hibernate is failing to work this way.  This is probably because the relationships in the tables below are not configured in hibernate.
            inspectionDAO.saveIpRecord(ipRecord);
            inspectionDAO.saveIpTransact(ipRecord, inspectionResponseDTO.getSerialList());
            inspectionDAO.saveIpRecordToProc(ipRecord, inspectionResponseDTO.getProcessCodeList());
            inspectionDAO.saveIpResult(ipRecord, inspectionResponseDTO.getSpecificCriteriaDTOList(), ipRecord.getIpsn());
            for (InspectionCriteriaDTO dto: inspectionResponseDTO.getSpecificCriteriaDTOList()) {
                if (!StringUtils.isEmpty(dto.getResult())) {
                    //memoService.saveMemo("IP", dto.getBusinessUnit(), dto.getResult(), );
                }
                
            }
            
        } else {
            RecordLockingResponseDTO recordLockingResponseDTO = recordLockingService.lockRecord(inspectionListingRequestDTO.getIpsn(), "IP", inspectionListingRequestDTO.getLoginId(), inspectionListingRequestDTO.getBusinessUnit());
            if (recordLockingResponseDTO.isSuccess()) {
                inspectionResponseDTO = getInspectionRecord(inspectionListingRequestDTO, ipType);
            } else {
                inspectionResponseDTO.setMessage(recordLockingResponseDTO.getMessage());
            }
        }
        return inspectionResponseDTO;
    }

    private InspectionResponseDTO getInspectionRecord(InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();

        IpRecord ipRecord = inspectionDAO.getInspection(inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn());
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
            inspectionResponseDTO.getSerialList().add(ipTransact);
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

            // get Memo Text
            MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
            memoRequestDTO.setModuleType("IP");
            memoRequestDTO.setrStatus("A");
            memoRequestDTO.setMtsn(inspectionCriteriaDTO.getCritSN());
            inspectionCriteriaDTO.setResult(memoService.getMemoText(memoRequestDTO, inspectionCriteriaDTO.getBusinessUnit(), true).getText());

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
                inspectionCriteriaDTO.setMeasurementRequired(ipCriteria.getMeasurementReq() == "T" ? true : false);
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
            
            // loading existing measurements
            IpNumResult ipNumResult = inspectionDAO.getIpNumResult(ipResult.getIpsn(), inspectionCriteriaDTO.getBusinessUnit());
            if (ipNumResult != null) {
                inspectionCriteriaDTO.setNumResultSN(ipNumResult.getNumResultSn());
                inspectionCriteriaDTO.setSerialNumber(ipNumResult.getSerialNum());
                inspectionCriteriaDTO.setPiece(ipNumResult.getPiece());
                inspectionCriteriaDTO.setMeasure(ipNumResult.getMeasure());
                inspectionCriteriaDTO.setAttribute(ipNumResult.getAttribute());
                inspectionCriteriaDTO.setWhoModified(ipNumResult.getWhoModified());
                inspectionCriteriaDTO.setDateModified(ipNumResult.getDateModified());
            }

            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }
        return removeDuplicates(inspectionCriteriaDTOList);
    }

    private InspectionResponseDTO createInspection(InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType) throws Exception {
        List<InspectionCriteriaDTO> criteriaDTOList = new ArrayList();

        IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpSetup(ipSetup);

        inspectionResponseDTO.setIpTypeObj(ipType);
        inspectionResponseDTO.setTypeRev(ipType.getTypeRev());

        Map securityGroupMap = inspectionListingRequestDTO.getSecurityGroupMap();
        String allowIpUseCriteriaStatus = (String) securityGroupMap.get("securityGroupMap");
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatus(inspectionListingRequestDTO.getBusinessUnit(), allowIpUseCriteriaStatus);
        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);

        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(inspectionListingRequestDTO.getLoginId(), inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setgSkillsToEmpList(gSkillsToEmpList);

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(inspectionListingRequestDTO.getOrderNum(), inspectionListingRequestDTO.getBusinessUnit());
        BeanUtils.copyProperties(inspectionResponseDTO, gWorkOrders);
        inspectionResponseDTO.setOrderNum(gWorkOrders.getWorkOrder());
        inspectionResponseDTO.setDueDate(gWorkOrders.getSchCompleteDate());
        inspectionResponseDTO.setOrderDate(gWorkOrders.getJobdate());
        inspectionResponseDTO.setPartPlanner(gWorkOrders.getPlanner());
        inspectionResponseDTO.setCustomerNumber(gWorkOrders.getCustomerId());

        GItemMaster gItemMaster = itemDAO.getItemMaster(gWorkOrders.getPartNumber(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getMasterBusinessUnit());
        inspectionResponseDTO.setPartGroup(gItemMaster.getPartGroup());
        inspectionResponseDTO.setCommRefNum(gItemMaster.getCommRefNum());
        inspectionResponseDTO.setPartCriticalityCode(gItemMaster.getPartCriticalityCode());
        inspectionResponseDTO.setInspStatus("S");
        inspectionResponseDTO.setFromHost("F");
        inspectionResponseDTO.setIsSerialized("T");
        inspectionResponseDTO.setSerializedFrmHst("F");
        inspectionResponseDTO.setIsLotControlled("F");
        inspectionResponseDTO.setLotResultMtsn(0L);

        Collections.addAll(inspectionResponseDTO.getSerialList(), inspectionListingRequestDTO.getSerials());
        Collections.addAll(inspectionResponseDTO.getProcessCodeList(), inspectionListingRequestDTO.getProcessCodes());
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
            if (criteriaType.name().equals("C") || criteriaType.name().equals("P") || criteriaType.name().equals("R")) {
                List<IpCriteriaIntfc> criteriaFromThisPass = new ArrayList();
                criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getOperation(),
                        inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionListingRequestDTO.getCommRefNum(),
                        inspectionListingRequestDTO.getPartGroup()));
                if ((criteriaType.name().equals("C") || (criteriaType.name().equals("P"))) && criteriaFromThisPass.size() == 0) {
                    criteriaFromThisPass.addAll(inspectionDAO.getCommonCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getBusinessUnit(), null,
                            inspectionListingRequestDTO.getMasterBusinessUnit(), ipSetup.getReqCritApproval(), criteriaType.name(), inspectionListingRequestDTO.getCommRefNum(),
                            inspectionListingRequestDTO.getPartGroup()));
                }

                ipCommonCriteria.addAll(criteriaFromThisPass);
                criteriaDTOList.addAll(loadCommonCriteria(ipCommonCriteria, criteriaType, inspectionListingRequestDTO.getLotQty(), ipType));
            }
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
            int qtyCompare = ipCriteria.getQuantity().compareTo(new BigDecimal(0L));

            BigDecimal totalQuantity = ipCriteria.getQuantityCount().add(new BigDecimal(lotQty));
            int totalQtyCompare = totalQuantity.compareTo(ipCriteria.getQuantity());

            BigDecimal qtyPlusOne = ipCriteria.getQuantityCount().add(new BigDecimal(1L));
            int qtyPlusOneCompare = qtyPlusOne.compareTo(ipCriteria.getQuantity());

            if (("S".equals(ipCriteria.getPeriodType()) && (ipCriteria.getDateNextLoad().after(new Date())))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, false, ipType, lotQty);
                break;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (ipCriteria.getDateExpires().before(new Date())))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, false, ipType, lotQty);
                break;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(ipCriteria.getQuantityType())) && (totalQtyCompare == 1))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, false, ipType, lotQty);
                break;
            }
            if (("E".equals(ipCriteria.getPeriodType()) && ("L".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare == 1))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, false, ipType, lotQty);
                break;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(ipCriteria.getQuantityType())) && (totalQtyCompare == -1))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, true, ipType, lotQty);
                break;
            }
            if (("Q".equals(ipCriteria.getPeriodType()) && (qtyCompare == 1) && ("P".equals(ipCriteria.getQuantityType())) && (qtyPlusOneCompare == -1))) {
                loadSpecificCriteriaDTO(inspectionCriteriaDTOList, ipCriteria, true, ipType, lotQty);
                break;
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

            inspectionCriteriaDTO.setCritType(criteriaType.getDescr());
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
        String criteriaGroupOrder = new String();
        switch (criteriaType) {
            case "P":
                return ipType.getPgrpGrpOrd();
            case "C":
                return ipType.getCommGrpOrd();
            case "R":
                return ipType.getProcessGrpOrd();
            case "O":
                return ipType.getOperationGrpOrd();
            default:
                return null;
        }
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
}
