// LINT_TAG B63E135AB7D143B57CD77301A025C929B6A71B1484A4AEE64FCF4F940C873035
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SpcMachineDAO;
import com.tiptech.tipqadatamodel.dao.SpcSetupDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.domain.SpcWecoResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcPointDTO;
import com.tiptech.tipqadatamodel.dto.SpcPointListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.SpcCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultRegisterRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultRegisterResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultsRegisterRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultsRegisterResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPointListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionLinkCheckRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionLinkCheckResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritValidationDTO;
import com.tiptech.tipqaservices.dto.SpcSubgroupListResponseDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
@Service(value = "SpcService")
public class SpcService {

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private SpcDAO spcDAO;

    @Autowired
    private SpcSetupDAO spcSetupDAO;

    @Autowired
    private SpcMachineDAO spcMachineDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private DateUtils dateUtils;

    private static final MathContext mathContext = new MathContext(13);

    public SpcSetupListResponseDTO listSpcSetups(SpcSetupListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        // businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SpcSetupDTO> spcSetupDTOs = spcSetupDAO.listSpcSetups(businessUnits, null);
        SpcSetupListResponseDTO response = new SpcSetupListResponseDTO();
        response.setSpcSetupList(spcSetupDTOs);
        return response;
    }

    public SpcSetupListResponseDTO getSpcSetup(SpcSetupListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        // businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SpcSetupDTO> spcSetupDTOs = spcSetupDAO.getSpcSetup(businessUnits);
        SpcSetupListResponseDTO response = new SpcSetupListResponseDTO();
        response.setSpcSetupList(spcSetupDTOs);
        return response;
    }

    public SpcSetupSaveResponseDTO saveSpcSetup(SpcSetupSaveRequestDTO request) {
        SpcSetupSaveResponseDTO response = new SpcSetupSaveResponseDTO();
        SpcSetupDTO dto = new SpcSetupDTO();
        copyProperties(request.getSpcSetup(), dto);
        dto.setRevisedBy(userInfo.getLoginId());
        if (dto.isCommentsUpdated()) {
            dto.setCommentsMtsn(memoService.saveMemo("SPC", dto.getBusinessUnit(), dto.getCommentsText(), 0L));
        }
        response.setSpcSetup(spcSetupDAO.saveSpcSetup(dto));
        return response;
    }

    public SpcMachineListResponseDTO listSpcMachines(SpcMachineListRequestDTO req) {
        SpcMachineListResponseDTO response = new SpcMachineListResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<SpcMachines> spcMachines = spcMachineDAO.listSpcMachines(businessUnits, req);
        response.setSpcMachineList(spcMachines);
        return response;
    }

    public SpcMachineUpdateResponseDTO updateSaveSpcMachine(SpcMachineUpdateRequestDTO request) throws Exception {
        SpcMachineUpdateResponseDTO response = new SpcMachineUpdateResponseDTO();
        if (!isNullorEmpty(request.getSpcMachine().getMachine()) && !request.getSpcMachine().getMachine().trim().isEmpty()) {
            if (request.isIsNew()) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        SpcMachines.class,
                        "machine",
                        request.getSpcMachine().getMachine(),
                        request.getBusinessUnit(),
                        request.isIsNew(),
                        false
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
            SpcMachines machineCode = spcMachineDAO.getMachineCode(request.getSpcMachine().getMachine(), request.getBusinessUnit());
            if (machineCode != null && !request.isIsNew()) {
                request.getSpcMachine().setSpcMachinesPk(machineCode.getSpcMachinesPk());
            }
            request.getSpcMachine().setRevisedBy(userInfo.getLoginId());
            request.getSpcMachine().setDateRevised(dateUtils.getCurrentUTCDate());
            spcMachineDAO.updateSaveSpcMachine(request.getSpcMachine(), request.isIsNew());
            response.setSpcMachine(spcMachineDAO.getMachineCode(request.getSpcMachine().getMachine(), request.getBusinessUnit()));
        } else {
            response.setMessage("MISSING_MACHINE_CODE");
        }
        return response;
    }

    public BaseDTO deleteOrReactivateSpcMachine(SpcMachineDeleteOrReactivateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        SpcMachines record = spcMachineDAO.getMachineCode(request.getMachine(), request.getBusinessUnit());
        if(record != null) {
            if ("I".equals(record.getRStatus())) {
                String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                        SpcMachines.class,
                        "machine",
                        request.getMachine(),
                        request.getBusinessUnit(),
                        false,
                        true
                );

                if (duplicateMessage != null) {
                    response.setMessage(duplicateMessage);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateRevised(dateUtils.getCurrentUTCDate());
            record.setRevisedBy(userInfo.getLoginId());
            spcMachineDAO.updateSaveSpcMachine(record, false);
        } else {
            response.setMessage("MACHINE_CODE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public SpcPointListResponseDTO listPoints(SpcPointListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        SpcPointListResponseDTO response = new SpcPointListResponseDTO();
        List<SpcPointDTO> pointList;
        pointList = spcDAO.listPoints(businessUnits, request);
        response.setSpcPointList(pointList);
        return response;
    }

    public SpcSubgroupListResponseDTO listSubgroups(SpcSubgroupListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        SpcSubgroupListResponseDTO response = new SpcSubgroupListResponseDTO();
        List<SpcSubgroupDTO> subgroupList;
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        subgroupList = spcDAO.listSubgroups(businessUnits, request, maxplus);
        if (subgroupList != null && max > 0 && subgroupList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            subgroupList.subList(max, subgroupList.size()).clear();
        }
        response.setSpcSubgroupList(subgroupList);
        return response;
    }

    public SpcCriteriaListResponseDTO listCriteria(SpcCriteriaListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        SpcCriteriaListResponseDTO response = new SpcCriteriaListResponseDTO();
        List<SpcCriteriaDTO> criteriaList;
        criteriaList = spcDAO.listCriteriaExt(businessUnits, request.getCritSn(), request.getPartNumber(), request.getPartRevision(), request.getOperationCode(), request.getCritCode());
        response.setSpcCriteriaList(criteriaList);
        return response;
    }

    public SpcSessionListResponseDTO listSessions(SpcSessionListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        SpcSessionListResponseDTO response = new SpcSessionListResponseDTO();
        List<SpcSession> sessionList;
        sessionList = spcDAO.listSessions(businessUnits, request.getSessionSn(), request.getPartNumber(), request.getPartRevision(), request.getOperationCode(), null);
        response.setSpcSessionList(sessionList);
        return response;
    }

    public SpcCriteriaUpdateResponseDTO updateSaveCriteria(SpcCriteriaUpdateRequestDTO request) {
        SpcCriteriaUpdateResponseDTO response = new SpcCriteriaUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getSpcCriteria().getBusinessUnit());
        List<SpcCriteriaDTO> criteriaList = spcDAO.listCriteriaExt(businessUnits, request.getSpcCriteria().getCritSn(), null, null, null, null);
        if (!criteriaList.isEmpty() && request.isIsNew()) {
            response.setMessage("DUPLICATE_SPC_CRITERIA");
        } else {
            SpcCriteriaDTO criteria;
            criteria = criteriaList.get(criteriaList.size() - 1);
            String[] excluded = {"spcCriteriaPk", "critSn", "critRev"};
            copyProperties(request.getSpcCriteria(), criteria, excluded);
            if (!criteriaList.isEmpty() && !request.isIsNew()) {
                criteria.setCritRev(criteria.getCritRev() + 1);
            } else {
                criteria.setCritRev(1);
            }
            criteria.setCritDate(utilDAO.getCurrentUTCDate());
            criteria.setWhoModified(userInfo.getLoginId());
            spcDAO.updateSaveCriteriaExt(criteria, request.isIsNew());
            criteriaList = spcDAO.listCriteriaExt(businessUnits, criteria.getCritSn(), null, null, null, null);
            if (!criteriaList.isEmpty()) {
                response.setSpcCriteria(criteriaList.get(criteriaList.size() - 1));
            }
        }
        return response;
    }

    public SpcSessionUpdateResponseDTO updateSaveSession(SpcSessionUpdateRequestDTO request) {
        SpcSessionUpdateResponseDTO response = new SpcSessionUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getSpcSession().getBusinessUnit());
        List<SpcSession> sessionList = spcDAO.listSessions(businessUnits, request.getSpcSession().getSessionSn(), null, null, null, 1);
        if (!sessionList.isEmpty() && request.isIsNew()) {
            response.setMessage("DUPLICATE_SPC_SESSION");
        } else {
            SpcSession session;
            if (!sessionList.isEmpty() && !request.isIsNew()) {
                session = sessionList.get(0);
                String[] excluded = {"spcSessionPk", "sessionSn"};
                copyProperties(request.getSpcSession(), session, excluded);
            } else {
                session = new SpcSession();
                String[] excluded = {"spcSessionPk", "sessionSn", "employee", "sessionDate"};
                copyProperties(request.getSpcSession(), session, excluded);
                session.setEmployee(userInfo.getLoginId());
                session.setSessionDate(utilDAO.getCurrentUTCDate());
            }
            spcDAO.updateSaveSession(session, request.isIsNew());
            sessionList = spcDAO.listSessions(businessUnits, session.getSessionSn(), null, null, null, 1);
            if (!sessionList.isEmpty()) {
                response.setSpcSession(sessionList.get(0));
            }
        }
        return response;
    }

    public SpcNumResultListResponseDTO listNumResults(SpcNumResultListRequestDTO request) {
        SpcNumResultListResponseDTO response = new SpcNumResultListResponseDTO();
        List<SpcNumResult> numResultList;
        numResultList = spcDAO.listNumResults(request.getBusinessUnit(), request.getSessionSn(), request.getCritSn(), null);
        response.setSpcNumResultList(numResultList);
        return response;
    }

    public SpcNumResultsRegisterResponseDTO registerNumResults(SpcNumResultsRegisterRequestDTO request) {
        String businessUnit = request.getBusinessUnit();
        long sessionSn = request.getSessionSn();
        SpcNumResultsRegisterResponseDTO response = new SpcNumResultsRegisterResponseDTO();
        response.setResults(new ArrayList<>());
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        SpcSession session = spcDAO.getSession(businessUnit, sessionSn);
        SpcCriteria criterion = null;
        if (request.getCritType() == null || "S".equals(request.getCritType())) {
            criterion = spcDAO.getCriteria(businessUnit, request.getCritSn());
        }
        if (isNull(criterion)) {
            SpcCommCrit commonCriterion = spcDAO.getComCriteria(businessUnit, request.getCritSn());
            if (!isNull(commonCriterion)) {
                criterion = new SpcCriteria();
                copyProperties(commonCriterion, criterion);
            }
        }
        List<SpcSetupDTO> setups = spcSetupDAO.getSpcSetup(businessUnits);
        SpcSetupDTO setup = setups.get(0);
        for(int i = 0; i < request.getMeasures().size(); i++) {
            BigDecimal measure = request.getMeasures().get(i);
            boolean endSubgroup = i == request.getMeasures().size() - 1;
            if (!isNull(criterion) && (criterion.getSpecMax() != null && criterion.getSpecMin() != null && criterion.getSpecMin().compareTo(criterion.getSpecMax()) <= 0)) {
                long critSn = criterion.getCritSn();
                spcDAO.registerNumResult(businessUnit, sessionSn, critSn, measure);
                List<SpcSession> allSessions;
                allSessions = spcDAO.listSessions(businessUnits, null, session.getPartNumber(), session.getPartRevision(), session.getOperationCode(), 25);
                List<List<SpcNumResult>> numResultSubgroups = new ArrayList<>();
                for (SpcSession aSession : allSessions) {
                    if ("T".equals(setup.getSkipObviousOut()) && !isNull(setup.getMaxMinFactor()) && sessionSn == aSession.getSessionSn() && !isNull(criterion.getTarget())) {
                        List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null);
                        List<SpcNumResult> filteredNumResults = new ArrayList<>();
                        for (SpcNumResult numResult : numResults) {
                            if (!isNull(numResult.getMeasure())) {
                                BigDecimal minMax = criterion.getSpecMax().subtract(criterion.getSpecMin()).multiply(new BigDecimal(setup.getMaxMinFactor()));
                                if (numResult.getMeasure().compareTo(minMax.add(criterion.getTarget())) <= 0
                                        && numResult.getMeasure().compareTo(criterion.getTarget().subtract(minMax)) >= 0) {
                                    filteredNumResults.add(numResult);
                                }
                            }
                        }
                        if (filteredNumResults.size() > 0) {
                            numResultSubgroups.add(filteredNumResults);
                        }
                    } else {
                        numResultSubgroups.add(spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null));
                    }
                }
                long pointCount = nestedCount(numResultSubgroups);
                List<BigDecimal> pointMeasures = new ArrayList<>((int) pointCount);
                for (List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
                    for (SpcNumResult numResult : numResultSubgroup) {
                        pointMeasures.add(numResult.getMeasure());
                    }
                }
                List<List<BigDecimal>> subgroups = new ArrayList<>(numResultSubgroups.size());
                for (List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
                    if (!numResultSubgroup.isEmpty()) {
                        List<BigDecimal> subgroup = new ArrayList<>(numResultSubgroup.size());
                        for (SpcNumResult numResult : numResultSubgroup) {
                            if (!isNull(numResult.getMeasure())) {
                                subgroup.add(numResult.getMeasure());
                            }
                        }
                        subgroups.add(subgroup);
                    }
                }
                List<BigDecimal> subgroupsXbar = calculateSubgroupsXbar(subgroups);
                List<BigDecimal> subgroupsMin = calculateSubgroupsMin(subgroups);
                List<BigDecimal> subgroupsMax = calculateSubgroupsMax(subgroups);
                List<BigDecimal> subgroupsRange = calculateSubgroupsRange(subgroupsMin, subgroupsMax);
                BigDecimal xbarBar = BigDecimal.ZERO;
                if (!subgroupsXbar.isEmpty()) {
                    xbarBar = calculateAverage(subgroupsXbar);
                }
                BigDecimal Rbar = BigDecimal.ZERO;
                if (!subgroupsRange.isEmpty()) {
                    Rbar = calculateAverage(subgroupsRange);
                }
                BigDecimal xbarSigma = BigDecimal.ZERO;
                if (!pointMeasures.isEmpty()) {
                    xbarSigma = calculateStdDeviation(pointMeasures, xbarBar);
                }
                BigDecimal three = new BigDecimal("3");
                BigDecimal xbarSigmaTimes3 = xbarSigma.multiply(three);
                BigDecimal rangeSigma = BigDecimal.ZERO;
                if (!subgroupsRange.isEmpty()) {
                    rangeSigma = calculateStdDeviation(subgroupsRange, Rbar);
                }
                BigDecimal rangeSigmaTimes3 = rangeSigma.multiply(three);
                BigDecimal xucl = xbarBar.add(xbarSigmaTimes3);
                BigDecimal xlcl = xbarBar.subtract(xbarSigmaTimes3);
                BigDecimal rucl = Rbar.add(rangeSigmaTimes3);
                BigDecimal rlcl = Rbar.subtract(xbarSigmaTimes3).max(BigDecimal.ZERO);
                BigDecimal Cp;
                if (xbarSigma.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigma.compareTo(new BigDecimal("-0.000001")) < 0) {
                    Cp = criterion.getSpecMax().subtract(criterion.getSpecMin()).divide(xbarSigma.multiply(new BigDecimal("6")), mathContext);
                } else if (criterion.getSpecMax().subtract(criterion.getSpecMin()).compareTo(BigDecimal.ZERO) >= 0) {
                    Cp = new BigDecimal("9999999.999999");
                } else {
                    Cp = new BigDecimal("-9999999.999999");
                }
                BigDecimal Cpk;
                if (xbarSigmaTimes3.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigmaTimes3.compareTo(new BigDecimal("-0.000001")) < 0) {
                    Cpk = xbarBar.subtract(criterion.getSpecMin()).divide(xbarSigmaTimes3, mathContext).min(criterion.getSpecMax().subtract(xbarBar).divide(xbarSigmaTimes3, mathContext));
                } else if (xbarBar.subtract(criterion.getSpecMin()).min(criterion.getSpecMax().subtract(xbarBar)).compareTo(BigDecimal.ZERO) >= 0) {
                    Cpk = new BigDecimal("9999999.999999");
                } else {
                    Cpk = new BigDecimal("-9999999.999999");
                }
                BigDecimal minMeasure = calculateMin(subgroupsMin);
                BigDecimal maxMeasure = calculateMax(subgroupsMax);
                long nextId;
                List<SpcResult> results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
                SpcResult result;
                if (!results.isEmpty()) {
                    result = results.get(0);
                    nextId = result.getResultId();
                } else {
                    result = new SpcResult();
                    nextId = spcDAO.getNextResultId(criterion.getBusinessUnit(), criterion.getCritSn(), session.getOperationCode(), session.getPartNumber(), session.getMachine());
                }
                List<SpcWecoResult> wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, 1);
                SpcWecoResult wecoResult = new SpcWecoResult();
                if (!wecoResults.isEmpty()) {
                    wecoResult = wecoResults.get(0);
                } else {
                    wecoResult = newWecoResult(businessUnit, sessionSn, critSn, nextId);
                }
                result.setResultId(nextId);
                result.setBusinessUnit(session.getBusinessUnit());
                result.setWorkOrder(session.getWorkOrder());
                result.setOperationCode(session.getOperationCode());
                result.setPartNumber(session.getPartNumber());
                result.setPartRevision(session.getPartRevision());
                result.setEmployee(session.getEmployee());
                result.setMachine(session.getMachine());
                result.setSessionSn(session.getSessionSn());
                result.setCritSn(criterion.getCritSn());
                result.setCritRev(criterion.getCritRev());
                result.setXbar(subgroupsXbar.get(subgroupsXbar.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
                result.setRange(subgroupsRange.get(subgroupsRange.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
                result.setXucl(xucl.setScale(6, RoundingMode.HALF_EVEN));
                result.setXlcl(xlcl.setScale(6, RoundingMode.HALF_EVEN));
                result.setRucl(rucl.setScale(6, RoundingMode.HALF_EVEN));
                result.setRlcl(rlcl.setScale(6, RoundingMode.HALF_EVEN));
                result.setMinMeasure(minMeasure.setScale(6, RoundingMode.HALF_EVEN));
                result.setMaxMeasure(maxMeasure.setScale(6, RoundingMode.HALF_EVEN));
                result.setCpClCalc(Cp.setScale(6, RoundingMode.HALF_EVEN));
                result.setCpkClCalc(Cpk.setScale(6, RoundingMode.HALF_EVEN));
                result.setXbarBar(xbarBar.setScale(6, RoundingMode.HALF_EVEN));
                result.setRBar(Rbar.setScale(6, RoundingMode.HALF_EVEN));
                result.setCritCodeOrder(0L);
                result.setCritGroupOrder(0L);
                spcDAO.updateSaveResult(result);
                spcDAO.updateSaveWecoResult(wecoResult);
//            long numResultCount = spcDAO.countNumResults(businessUnit, sessionSn, critSn);
                wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, null);
                if (endSubgroup && "T".equals(setup.getActivateControlRules())) {
                    executeWecoTests(subgroupsXbar, xbarBar, xbarSigma, setup, wecoResults, false);
                    executeWecoTests(subgroupsRange, Rbar, rangeSigma, setup, wecoResults, true);
                    sendWecoEmails(session, criterion, setup, wecoResults);
                    for (SpcWecoResult wecoResult1 : wecoResults) {
                        spcDAO.updateSaveWecoResult(wecoResult1);
                    }
                }
                SpcNumResultRegisterResponseDTO measureResponse = new SpcNumResultRegisterResponseDTO();
                results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
                if (!results.isEmpty()) {
                    measureResponse.setResult(results.get(0));
                }
                wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, 1);
                if (!wecoResults.isEmpty()) {
                    measureResponse.setWecoResult(wecoResults.get(0));
                }
                List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, sessionSn, critSn, 1);
                if (!numResults.isEmpty()) {
                    measureResponse.setNumResult(numResults.get(0));
                }
                response.getResults().add(measureResponse);
            }
        }
        return response;
    }

    public SpcNumResultRegisterResponseDTO registerNumResult(SpcNumResultRegisterRequestDTO request) {
        String businessUnit = request.getBusinessUnit();
        long sessionSn = request.getSessionSn();
        BigDecimal measure = request.getMeasure();
        SpcNumResultRegisterResponseDTO response = new SpcNumResultRegisterResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        SpcSession session = spcDAO.getSession(businessUnit, sessionSn);
        SpcCriteria criterion = spcDAO.getCriteria(businessUnit, request.getCritSn());
        if (isNull(criterion)) {
            SpcCommCrit commonCriterion = spcDAO.getComCriteria(businessUnit, request.getCritSn());
            if (!isNull(commonCriterion)) {
                criterion = new SpcCriteria();
                copyProperties(commonCriterion, criterion);
            }
        }
        List<SpcSetupDTO> setups = spcSetupDAO.getSpcSetup(businessUnits);
        SpcSetupDTO setup = setups.get(0);
        if (!isNull(criterion) && (criterion.getSpecMax() != null && criterion.getSpecMin() != null && criterion.getSpecMin().compareTo(criterion.getSpecMax()) <= 0)) {
            long critSn = criterion.getCritSn();
            spcDAO.registerNumResult(businessUnit, sessionSn, critSn, measure);
            List<SpcSession> allSessions = spcDAO.listSessions(businessUnits, null, criterion.getPartNumber(), criterion.getPartRevision(), criterion.getOperationCode(), 25);
            if (allSessions.isEmpty()) {
                allSessions = spcDAO.listSessions(businessUnits, null, session.getPartNumber(), session.getPartRevision(), session.getOperationCode(), 25);
            }
            List<List<SpcNumResult>> numResultSubgroups = new ArrayList<>();
            for (SpcSession aSession : allSessions) {
                if ("T".equals(setup.getSkipObviousOut()) && !isNull(setup.getMaxMinFactor()) && sessionSn == aSession.getSessionSn()) {
                    List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null);
                    List<SpcNumResult> filteredNumResults = new ArrayList<>();
                    for(SpcNumResult numResult : numResults) {
                        if (!isNull(numResult.getMeasure())) {
                            BigDecimal minMax = criterion.getSpecMax().subtract(criterion.getSpecMin()).multiply(new BigDecimal(setup.getMaxMinFactor()));
                            if (numResult.getMeasure().compareTo(minMax.add(criterion.getTarget())) <= 0
                                    && numResult.getMeasure().compareTo(criterion.getTarget().subtract(minMax)) >= 0) {
                                filteredNumResults.add(numResult);
                            }
                        }
                    }
                    if (filteredNumResults.size() > 0) {
                        numResultSubgroups.add(filteredNumResults);
                    }
                } else {
                    numResultSubgroups.add(spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null));
                }
            }
            long pointCount = nestedCount(numResultSubgroups);
            List<BigDecimal> pointMeasures = new ArrayList<>((int) pointCount);
            for (List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
                for (SpcNumResult numResult : numResultSubgroup) {
                    pointMeasures.add(numResult.getMeasure());
                }
            }
            List<List<BigDecimal>> subgroups = new ArrayList<>(numResultSubgroups.size());
            for (List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
                if (!numResultSubgroup.isEmpty()) {
                    List<BigDecimal> subgroup = new ArrayList<>(numResultSubgroup.size());
                    for (SpcNumResult numResult : numResultSubgroup) {
                        if(!isNull(numResult.getMeasure())) {
                            subgroup.add(numResult.getMeasure());
                        }
                    }
                    subgroups.add(subgroup);
                }
            }
            List<BigDecimal> subgroupsXbar = calculateSubgroupsXbar(subgroups);
            List<BigDecimal> subgroupsMin = calculateSubgroupsMin(subgroups);
            List<BigDecimal> subgroupsMax = calculateSubgroupsMax(subgroups);
            List<BigDecimal> subgroupsRange = calculateSubgroupsRange(subgroupsMin, subgroupsMax);
            BigDecimal xbarBar = BigDecimal.ZERO;
            if (!subgroupsXbar.isEmpty()) {
                xbarBar = calculateAverage(subgroupsXbar);
            }
            BigDecimal Rbar = BigDecimal.ZERO;
            if (!subgroupsRange.isEmpty()) {
                Rbar = calculateAverage(subgroupsRange);
            }
            BigDecimal xbarSigma = BigDecimal.ZERO;
            if (!pointMeasures.isEmpty()) {
                xbarSigma = calculateStdDeviation(pointMeasures, xbarBar);
            }
            BigDecimal three = new BigDecimal("3");
            BigDecimal xbarSigmaTimes3 = xbarSigma.multiply(three);
            BigDecimal rangeSigma = BigDecimal.ZERO;
            if (!subgroupsRange.isEmpty()) {
                rangeSigma = calculateStdDeviation(subgroupsRange, Rbar);
            }
            BigDecimal rangeSigmaTimes3 = rangeSigma.multiply(three);
            BigDecimal xucl = xbarBar.add(xbarSigmaTimes3);
            BigDecimal xlcl = xbarBar.subtract(xbarSigmaTimes3);
            BigDecimal rucl = Rbar.add(rangeSigmaTimes3);
            BigDecimal rlcl = Rbar.subtract(xbarSigmaTimes3).max(BigDecimal.ZERO);
            BigDecimal Cp;
            if (xbarSigma.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigma.compareTo(new BigDecimal("-0.000001")) < 0) {
                Cp = criterion.getSpecMax().subtract(criterion.getSpecMin()).divide(xbarSigma.multiply(new BigDecimal("6")), mathContext);
            } else if (criterion.getSpecMax().subtract(criterion.getSpecMin()).compareTo(BigDecimal.ZERO) >= 0) {
                Cp = new BigDecimal("9999999.999999");
            } else {
                Cp = new BigDecimal("-9999999.999999");
            }
            BigDecimal Cpk;
            if (xbarSigmaTimes3.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigmaTimes3.compareTo(new BigDecimal("-0.000001")) < 0) {
                Cpk = xbarBar.subtract(criterion.getSpecMin()).divide(xbarSigmaTimes3, mathContext).min(criterion.getSpecMax().subtract(xbarBar).divide(xbarSigmaTimes3, mathContext));
            } else if (xbarBar.subtract(criterion.getSpecMin()).min(criterion.getSpecMax().subtract(xbarBar)).compareTo(BigDecimal.ZERO) >= 0) {
                Cpk = new BigDecimal("9999999.999999");
            } else {
                Cpk = new BigDecimal("-9999999.999999");
            }
            BigDecimal minMeasure = calculateMin(subgroupsMin);
            BigDecimal maxMeasure = calculateMax(subgroupsMax);
            long nextId;
            List<SpcResult> results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
            SpcResult result;
            if (!results.isEmpty()) {
                result = results.get(0);
                nextId = result.getResultId();
            } else {
                result = new SpcResult();
                nextId = spcDAO.getNextResultId(criterion.getBusinessUnit(), criterion.getCritSn(), session.getOperationCode(), session.getPartNumber(), session.getMachine());
            }
            List<SpcWecoResult> wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, 1);
            SpcWecoResult wecoResult = new SpcWecoResult();
            if (!wecoResults.isEmpty()) {
                wecoResult = wecoResults.get(0);
            } else {
                wecoResult = newWecoResult(businessUnit, sessionSn, critSn, nextId);
            }
            result.setResultId(nextId);
            result.setBusinessUnit(session.getBusinessUnit());
            result.setWorkOrder(session.getWorkOrder());
            result.setOperationCode(session.getOperationCode());
            result.setPartNumber(session.getPartNumber());
            result.setPartRevision(session.getPartRevision());
            result.setEmployee(session.getEmployee());
            result.setMachine(session.getMachine());
            result.setSessionSn(session.getSessionSn());
            result.setCritSn(criterion.getCritSn());
            result.setCritRev(criterion.getCritRev());
            result.setXbar(subgroupsXbar.get(subgroupsXbar.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
            result.setRange(subgroupsRange.get(subgroupsRange.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
            result.setXucl(xucl.setScale(6, RoundingMode.HALF_EVEN));
            result.setXlcl(xlcl.setScale(6, RoundingMode.HALF_EVEN));
            result.setRucl(rucl.setScale(6, RoundingMode.HALF_EVEN));
            result.setRlcl(rlcl.setScale(6, RoundingMode.HALF_EVEN));
            result.setMinMeasure(minMeasure.setScale(6, RoundingMode.HALF_EVEN));
            result.setMaxMeasure(maxMeasure.setScale(6, RoundingMode.HALF_EVEN));
            result.setCpClCalc(Cp.setScale(6, RoundingMode.HALF_EVEN));
            result.setCpkClCalc(Cpk.setScale(6, RoundingMode.HALF_EVEN));
            result.setXbarBar(xbarBar.setScale(6, RoundingMode.HALF_EVEN));
            result.setRBar(Rbar.setScale(6, RoundingMode.HALF_EVEN));
            result.setCritCodeOrder(0L);
            result.setCritGroupOrder(0L);
            spcDAO.updateSaveResult(result);
            spcDAO.updateSaveWecoResult(wecoResult);
//            long numResultCount = spcDAO.countNumResults(businessUnit, sessionSn, critSn);
            wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, null);
            if (request.getEndSubgroup() && "T".equals(setup.getActivateControlRules())) {
                executeWecoTests(subgroupsXbar, xbarBar, xbarSigma, setup, wecoResults, false);
                executeWecoTests(subgroupsRange, Rbar, rangeSigma, setup, wecoResults, true);
                sendWecoEmails(session, criterion, setup, wecoResults);
            }
            results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
            if (!results.isEmpty()) {
                response.setResult(results.get(0));
            }
            wecoResults = spcDAO.listWecoResults(businessUnit, sessionSn, critSn, 1);
            if (!wecoResults.isEmpty()) {
                response.setWecoResult(wecoResults.get(0));
            }
            List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, sessionSn, critSn, 1);
            if (!numResults.isEmpty()) {
                response.setNumResult(numResults.get(0));
            }
        }
        return response;
    }

    private SpcWecoResult newWecoResult(String businessUnit, long sessionSn, long critSn, Long resultId) {
        SpcWecoResult wecoResult = new SpcWecoResult();
        wecoResult.setBusinessUnit(businessUnit);
        wecoResult.setSessionSn(sessionSn);
        wecoResult.setCritSn(critSn);
        wecoResult.setResultId(resultId);
        wecoResult.setXbar1OutsideZoneA("F");
        wecoResult.setXbar2Of3SuccInZoneA("F");
        wecoResult.setXbar4Of5SuccInZoneB("F");
        wecoResult.setXbar8SuccInZoneC("F");
        wecoResult.setXbar9SuccInZoneC("F");
        wecoResult.setXbar6ConsTrend("F");
        wecoResult.setXbar14ConsAlt("F");
        wecoResult.setXbar8ConsNotInZoneC("F");
        wecoResult.setXbar15ConsInZoneC("F");
        wecoResult.setRange1OutsideZoneA("F");
        wecoResult.setRange2Of3SuccInZoneA("F");
        wecoResult.setRange4Of5SuccInZoneB("F");
        wecoResult.setRange8SuccInZoneC("F");
        wecoResult.setRange9SuccInZoneC("F");
        wecoResult.setRange6ConsTrend("F");
        wecoResult.setRange14ConsAlt("F");
        wecoResult.setRange8ConsNotInZoneC("F");
        wecoResult.setRange15ConsInZoneC("F");
        return wecoResult;
    }

    private <T> long nestedCount(List<List<T>> nested) {
        long count = 0;
        for (List<T> inside : nested) {
            count += inside.size();
        }
        return count;
    }

    private void sendWecoEmails(SpcSession session, SpcCriteria criterion, SpcSetupDTO setup, List<SpcWecoResult> wecoResults) {
        List<String> events = new ArrayList<>();
        SpcWecoResult lastWecoResult = wecoResults.get(wecoResults.size() - 1);
        if ("T".equals(lastWecoResult.getXbar1OutsideZoneA())) {
            events.add("XBAR_WECO_1_OUTSIDE_ZONE_A");
        }
        if ("T".equals(lastWecoResult.getXbar2Of3SuccInZoneA())) {
            events.add("XBAR_WECO_2_OF_3_SUCC_IN_ZONE_A");
        }
        if ("T".equals(lastWecoResult.getXbar4Of5SuccInZoneB())) {
            events.add("XBAR_WECO_4_OF_5_SUCC_IN_ZONE_B");
        }
        if ("T".equals(lastWecoResult.getXbar8SuccInZoneC())) {
            events.add("XBAR_WECO_8_SUCC_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getXbar9SuccInZoneC())) {
            events.add("XBAR_WECO_9_SUCC_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getXbar6ConsTrend())) {
            events.add("XBAR_WECO_6_CONS_TREND");
        }
        if ("T".equals(lastWecoResult.getXbar14ConsAlt())) {
            events.add("XBAR_WECO_14_CONS_ALT");
        }
        if ("T".equals(lastWecoResult.getXbar8ConsNotInZoneC())) {
            events.add("XBAR_WECO_8_CONS_NOT_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getXbar15ConsInZoneC())) {
            events.add("XBAR_WECO_15_CONS_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getRange1OutsideZoneA())) {
            events.add("RANGE_WECO_1_OUTSIDE_ZONE_A");
        }
        if ("T".equals(lastWecoResult.getRange2Of3SuccInZoneA())) {
            events.add("RANGE_WECO_2_OF_3_SUCC_IN_ZONE_A");
        }
        if ("T".equals(lastWecoResult.getRange4Of5SuccInZoneB())) {
            events.add("RANGE_WECO_4_OF_5_SUCC_IN_ZONE_B");
        }
        if ("T".equals(lastWecoResult.getRange8SuccInZoneC())) {
            events.add("RANGE_WECO_8_SUCC_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getRange9SuccInZoneC())) {
            events.add("RANGE_WECO_9_SUCC_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getRange6ConsTrend())) {
            events.add("RANGE_WECO_6_CONS_TREND");
        }
        if ("T".equals(lastWecoResult.getRange14ConsAlt())) {
            events.add("RANGE_WECO_14_CONS_ALT");
        }
        if ("T".equals(lastWecoResult.getRange8ConsNotInZoneC())) {
            events.add("RANGE_WECO_8_CONS_NOT_IN_ZONE_C");
        }
        if ("T".equals(lastWecoResult.getRange15ConsInZoneC())) {
            events.add("RANGE_WECO_15_CONS_IN_ZONE_C");
        }
        if (!events.isEmpty()) {
            if ("FROMRI".equals(session.getMachine()) && "T".equals(setup.getSendRiViolationEmail())) {
                sendEmail(setup.getRiEmailRecipient(), events, session, criterion);
            }
            if ("FROMIP".equals(session.getMachine()) && "T".equals(setup.getSendIpViolationEmail())) {
                sendEmail(setup.getIpEmailRecipient(), events, session, criterion);
            }
            if ("FROSFE".equals(session.getMachine()) && "T".equals(setup.getSendShopViolationEmail())) {
                sendEmail(setup.getShopEmailRecipient(), events, session, criterion);
            }
        }
    }

    private void executeWecoTests(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, SpcSetupDTO setup, List<SpcWecoResult> wecoResults, boolean forRange) {
        if ("T".equals(setup.getWeco1OutsideZoneA())) {
            testWeco1OutsideZoneA(subgroups, mean, sigma, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco2Of3SuccInZoneA())) {
            testWeco2Of3SuccInZoneA(subgroups, mean, sigma, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco4Of5SuccInZoneB())) {
            testWeco4Of5SuccInZoneB(subgroups, mean, sigma, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco8SuccInZoneC())) {
            testWeco8SuccInZoneC(subgroups, mean, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco9SuccInZoneC())) {
            testWeco9SuccInZoneC(subgroups, mean, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco6ConsTrend())) {
            testWeco6ConsTrend(subgroups, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco14ConsAlt())) {
            testWeco14ConsAlt(subgroups, mean, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco8ConsNotInZoneC())) {
            testWeco8ConsNotInZoneC(subgroups, mean, sigma, wecoResults, forRange);
        } else if ("T".equals(setup.getWeco15ConsInZoneC())) {
            testWeco15ConsInZoneC(subgroups, mean, sigma, wecoResults, forRange);
        }
    }

    private void testWeco1OutsideZoneA(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 1) {
            return;
        }
        BigDecimal point = subgroups.get(subgroups.size() - 1);
        BigDecimal sigmaTimes3 = sigma.multiply(new BigDecimal("3"));
        if ((point.compareTo(mean.subtract(sigmaTimes3)) < 0) || (point.compareTo(mean.add(sigmaTimes3)) > 0)) {
            setTestWeco1OutsideZoneFail(-1, wecoResults, forRange);
        }
    }

    private void setTestWeco1OutsideZoneFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange1OutsideZoneA("T");
        } else {
            wecoResult.setXbar1OutsideZoneA("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco2Of3SuccInZoneA(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, List<SpcWecoResult> wecoResults, boolean forRange) {
        int start = -2;
        if (subgroups.size() < 2) {
            return;
        } else if (subgroups.size() >= 3) {
            start = -3;
        }
        BigDecimal sigmaTimes2 = sigma.multiply(new BigDecimal("2"));
        List<Integer> indices = new ArrayList<>(3);
        for (int i = start; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if ((point.compareTo(mean.subtract(sigmaTimes2)) < 0) || (point.compareTo(mean.add(sigmaTimes2)) > 0)) {
                indices.add(i);
            }
        }
        if (indices.size() >= 2) {
            for (Integer i : indices) {
                setTestWeco2Of3SuccInZoneAFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco2Of3SuccInZoneAFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange2Of3SuccInZoneA("T");
        } else {
            wecoResult.setXbar2Of3SuccInZoneA("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco4Of5SuccInZoneB(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, List<SpcWecoResult> wecoResults, boolean forRange) {
        int start = -4;
        if (subgroups.size() < 4) {
            return;
        } else if (subgroups.size() >= 5) {
            start = -5;
        }
        List<Integer> indices = new ArrayList<>(5);
        for (int i = start; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if ((point.compareTo(mean.subtract(sigma)) < 0) || (point.compareTo(mean.add(sigma)) > 0)) {
                indices.add(i);
            }
        }
        if (indices.size() >= 4) {
            for (Integer i : indices) {
                setTestWeco4Of5SuccInZoneBFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco4Of5SuccInZoneBFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange4Of5SuccInZoneB("T");
        } else {
            wecoResult.setXbar4Of5SuccInZoneB("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco8SuccInZoneC(List<BigDecimal> subgroups, BigDecimal mean, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 8) {
            return;
        }
        int countBelow = 0;
        int countAbove = 0;
        for (int i = -8; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if (point.compareTo(mean) < 0) {
                countBelow++;
            } else if (point.compareTo(mean) > 0) {
                countAbove++;
            }
        }
        if ((countBelow == 8) || (countAbove == 8)) {
            for (int i = -8; i < 0; i++) {
                setTestWeco8SuccInZoneCFail(i, wecoResults, forRange);
            }
        }
    }

    private void testWeco9SuccInZoneC(List<BigDecimal> subgroups, BigDecimal mean, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 9) {
            return;
        }
        int countBelow = 0;
        int countAbove = 0;
        for (int i = -9; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if (point.compareTo(mean) < 0) {
                countBelow++;
            } else if (point.compareTo(mean) > 0) {
                countAbove++;
            }
        }
        if ((countBelow == 9) || (countAbove == 9)) {
            for (int i = -9; i < 0; i++) {
                setTestWeco9SuccInZoneCFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco8SuccInZoneCFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange8SuccInZoneC("T");
        } else {
            wecoResult.setXbar8SuccInZoneC("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void setTestWeco9SuccInZoneCFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange9SuccInZoneC("T");
        } else {
            wecoResult.setXbar9SuccInZoneC("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco6ConsTrend(List<BigDecimal> subgroups, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 6) {
            return;
        }
        int countBelow = 0;
        int countAbove = 0;
        for (int i = -4; i < 0; i++) {
            BigDecimal pointBefore = subgroups.get(subgroups.size() + (i - 1));
            BigDecimal pointAfter = subgroups.get(subgroups.size() + i);
            if (pointAfter.compareTo(pointBefore) < 0) {
                countBelow++;
            } else if (pointAfter.compareTo(pointBefore) > 0) {
                countAbove++;
            }
        }
        if ((countBelow == 5) || (countAbove == 5)) {
            for (int i = -5; i < 0; i++) {
                setTestWeco6ConsTrendFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco6ConsTrendFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange6ConsTrend("T");
        } else {
            wecoResult.setXbar6ConsTrend("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco14ConsAlt(List<BigDecimal> subgroups, BigDecimal mean, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 14) {
            return;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 14);
        int count = 0;
        if (point0.compareTo(mean) < 0) {
            for (int i = -13; i < 0; i += 2) {
                count += subgroups.get(subgroups.size() + i).compareTo(mean) > 0 ? 1 : 0;
            }
            for (int i = -12; i < 0; i += 2) {
                count += subgroups.get(subgroups.size() + i).compareTo(mean) < 0 ? 1 : 0;
            }
        } else if (point0.compareTo(mean) > 0) {
            for (int i = -13; i < 0; i += 2) {
                count += subgroups.get(subgroups.size() + i).compareTo(mean) < 0 ? 1 : 0;
            }
            for (int i = -12; i < 0; i += 2) {
                count += subgroups.get(subgroups.size() + i).compareTo(mean) > 0 ? 1 : 0;
            }
        }
        if (count == 13) {
            for (int i = -14; i < 0; i++) {
                setTestWeco14ConsAltFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco14ConsAltFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange14ConsAlt("T");
        } else {
            wecoResult.setXbar14ConsAlt("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco8ConsNotInZoneC(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 8) {
            return;
        }
        int count = 0;
        for (int i = -8; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if ((point.compareTo(mean.subtract(sigma)) < 0) || (point.compareTo(mean.add(sigma)) > 0)) {
                count++;
            }
        }
        if (count == 8) {
            for (int i = -8; i < 0; i++) {
                setTestWeco8ConsNotInZoneCFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco8ConsNotInZoneCFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange8ConsNotInZoneC("T");
        } else {
            wecoResult.setXbar8ConsNotInZoneC("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void testWeco15ConsInZoneC(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, List<SpcWecoResult> wecoResults, boolean forRange) {
        if (subgroups.size() < 15) {
            return;
        }
        int count = 0;
        for (int i = -15; i < 0; i++) {
            BigDecimal point = subgroups.get(subgroups.size() + i);
            if ((point.compareTo(mean.subtract(sigma)) >= 0) && (point.compareTo(mean.add(sigma)) <= 0)) {
                count++;
            }
        }
        if (count == 15) {
            for (int i = -15; i < 0; i++) {
                setTestWeco15ConsInZoneCFail(i, wecoResults, forRange);
            }
        }
    }

    private void setTestWeco15ConsInZoneCFail(int offset, List<SpcWecoResult> wecoResults, boolean forRange) {
        SpcWecoResult wecoResult = wecoResults.get(wecoResults.size() + offset);
        if (forRange) {
            wecoResult.setRange15ConsInZoneC("T");
        } else {
            wecoResult.setXbar15ConsInZoneC("T");
        }
        spcDAO.updateSaveWecoResult(wecoResult);
    }

    private void sendEmail(String recipient, List<String> events, SpcSession session, SpcCriteria criterion) {
        String criterionInfo = !isNull(criterion.getCritCode()) ? criterion.getCritCode() : ((Long) criterion.getCritSn()).toString();
        try {
            notificationTemplateService.writeEmailRecordForSpc(recipient, criterionInfo, session.getSessionSn(),
                    userInfo.getLoginId(), events, criterion.getBusinessUnit());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    private BigDecimal calculateStdDeviation(List<BigDecimal> values, BigDecimal average) {
        BigDecimal acc = BigDecimal.ZERO;
        for (BigDecimal value : values) {
            acc = acc.add(value.subtract(average).pow(2));
        }
        return bigSqrt(acc.divide(new BigDecimal(values.size()), mathContext));
    }

    private BigDecimal calculateAverage(List<BigDecimal> values) {
        BigDecimal sum = BigDecimal.ZERO;
        for (BigDecimal value : values) {
            sum = sum.add(value);
        }
        return sum.divide(new BigDecimal(values.size()), mathContext);
    }

    private List<BigDecimal> calculateSubgroupsXbar(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for (List<BigDecimal> subgroup : subgroups) {
            results.add(calculateAverage(subgroup));
        }
        return results;
    }

    private List<BigDecimal> calculateSubgroupsMin(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for (List<BigDecimal> subgroup : subgroups) {
            results.add(calculateMin(subgroup));
        }
        return results;
    }

    private BigDecimal calculateMin(List<BigDecimal> numResults) {
        BigDecimal minimum = numResults.get(0);
        for (BigDecimal numResult : numResults) {
            minimum = minimum.min(numResult);
        }
        return minimum;
    }

    private List<BigDecimal> calculateSubgroupsMax(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for (List<BigDecimal> subgroup : subgroups) {
            results.add(calculateMax(subgroup));
        }
        return results;
    }

    private BigDecimal calculateMax(List<BigDecimal> numResults) {
        BigDecimal maximum = numResults.get(0);
        for (BigDecimal numResult : numResults) {
            maximum = maximum.max(numResult);
        }
        return maximum;
    }

    private List<BigDecimal> calculateSubgroupsRange(List<BigDecimal> mins, List<BigDecimal> maxs) {
        if (mins.size() != maxs.size()) {
            throw new IllegalArgumentException("Number of minimum and maximum values must match");
        }
        List<BigDecimal> results = new ArrayList<>(mins.size());
        for (int i = 0; i < mins.size(); i++) {
            results.add(maxs.get(i).subtract(mins.get(i)));
        }
        return results;
    }

    private static final BigDecimal SQRT_DIG = new BigDecimal(150);
    private static final BigDecimal SQRT_PRE = BigDecimal.TEN.pow(SQRT_DIG.intValue());

    /**
     * Private utility method used to compute the square root of a BigDecimal.
     *
     * @author Luciano Culacciatti
     * @url
     * http://www.codeproject.com/Tips/257031/Implementing-SqrtRoot-in-BigDecimal
     */
    private static BigDecimal sqrtNewtonRaphson(BigDecimal c, BigDecimal xn, BigDecimal precision) {
        BigDecimal fx = xn.pow(2).add(c.negate());
        BigDecimal fpx = xn.multiply(new BigDecimal(2));
        BigDecimal xn1 = fx.divide(fpx, 2 * SQRT_DIG.intValue(), RoundingMode.HALF_DOWN);
        xn1 = xn.add(xn1.negate());
        BigDecimal currentSquare = xn1.pow(2);
        BigDecimal currentPrecision = currentSquare.subtract(c);
        currentPrecision = currentPrecision.abs();
        if (currentPrecision.compareTo(precision) <= -1) {
            return xn1;
        }
        return sqrtNewtonRaphson(c, xn1, precision);
    }

    /**
     * Uses Newton Raphson to compute the square root of a BigDecimal.
     *
     * @author Luciano Culacciatti
     * @url
     * http://www.codeproject.com/Tips/257031/Implementing-SqrtRoot-in-BigDecimal
     */
    public static BigDecimal bigSqrt(BigDecimal c) {
        return sqrtNewtonRaphson(c, BigDecimal.ONE, BigDecimal.ONE.divide(SQRT_PRE, mathContext));
    }
    public Long createIpSpcCriteria(SpcCriteria criterion, boolean isNew) {
        return createIpSpcCriteria(criterion, isNew, null);
    }
    public Long createIpSpcCriteria(SpcCriteria criterion, boolean isNew,  Date transactionDate) {
        criterion.setModLinkFrom("IP");
        criterion.setWhoModified(userInfo.getLoginId());
        if (isNullorEmpty(criterion.getPartNumber())) {
            criterion.setPartNumber("N/A");
        }
        if (isNullorEmpty(criterion.getOperationCode())) {
            criterion.setOperationCode("N/A");
        }
        if (isNullorEmpty(criterion.getMeasurementReq())) {
            criterion.setMeasurementReq("T");
        }
        if (isNullorEmpty(criterion.getChartType())) {
            criterion.setChartType("X");
        }
        if (isNullorEmpty(criterion.getPchartPlotLcl())) {
            criterion.setPchartPlotLcl("N");
        }
        if (isNullorEmpty(criterion.getChartSubtype())) {
            criterion.setChartSubtype("V");
        }
        if (criterion.getAql() == null) {
            criterion.setAql(BigDecimal.ZERO);
        }
        if (isNullorEmpty(criterion.getUnits2())) {
            criterion.setUnits2("in");
        }
        if (criterion.getDisplayOrder() == null) {
            criterion.setDisplayOrder(0L);
        }
        if (criterion.getInstMtsn() == null) {
            criterion.setInstMtsn(0L);
        }
        if (isNullorEmpty(criterion.getChartLimitStyle())) {
            criterion.setChartLimitStyle("N");
        }
        criterion.setCritDate(isNull(transactionDate) ? utilDAO.getCurrentUTCDate() : transactionDate);
        long response = spcDAO.updateSaveCriteria(criterion, isNew);
        return response;
    }

    public Long createIpSpcComCriteria(SpcCommCrit criterion, boolean isNew) {
        criterion.setModLinkFrom("IP");
        criterion.setWhoModified(userInfo.getLoginId());
        if (isNullorEmpty(criterion.getMeasurementReq())) {
            criterion.setMeasurementReq("T");
        }
        if (isNullorEmpty(criterion.getChartType())) {
            criterion.setChartType("X");
        }
        if (isNullorEmpty(criterion.getPchartPlotLcl())) {
            criterion.setPchartPlotLcl("N");
        }
        if (isNullorEmpty(criterion.getChartSubtype())) {
            criterion.setChartSubtype("V");
        }
        if (criterion.getAql() == null) {
            criterion.setAql(BigDecimal.ZERO);
        }
        if (isNullorEmpty(criterion.getUnits2())) {
            criterion.setUnits2("in");
        }
        if (criterion.getDisplayOrder() == null) {
            criterion.setDisplayOrder(0L);
        }
        if (criterion.getInstMtsn() == null) {
            criterion.setInstMtsn(0L);
        }
        if (isNullorEmpty(criterion.getChartLimitStyle())) {
            criterion.setChartLimitStyle("N");
        }
        criterion.setCritDate(utilDAO.getCurrentUTCDate());
        long response = spcDAO.updateSaveComCriteria(criterion, isNew);
        return response;
    }

    public SpcSfeCommCritUpdateResponseDTO updateSaveSfeSpcComCriteria(Session session, SpcSfeCommCritUpdateRequestDTO req) {
        SpcSfeCommCritUpdateResponseDTO response = new SpcSfeCommCritUpdateResponseDTO();

        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(req.getBusinessUnit());
        List<SpcCriteriaDTO> dtoList = spcDAO.listCriteriaExt(session, businessUnits, null, null, null, null, req.getLabel(), "SFE");
        SpcCriteriaDTO dto = null;
        for(SpcCriteriaDTO currentDto : dtoList) {
            if("C".equals(currentDto.getCritType())) {
                if (isNull(dto) && !req.isIsNew()) {
                    dto = currentDto;
                } else {
                    response.setMessage("INVALID_SFE_CRIT_CODE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
        }
        if(req.isIsNew()) {
            dto = new SpcCriteriaDTO();
            dto.setCritRev(1);
            dto.setDisplayOrder(0L);
            dto.setInstMtsn(0L);
        } else {
            dto.setCritRev(dto.getCritRev() + 1);
        }
        if(isNullorEmpty(dto.getCritCode())) {
            dto.setCritCode(req.getLabel());
        }
        if(isNullorEmpty(dto.getCritDesc())) {
            dto.setCritDesc(req.getLabel());
        }
        if(isNullorEmpty(dto.getModLinkFrom())) {
            dto.setModLinkFrom("SFE");
        }
        if(isNullorEmpty(dto.getMeasurementReq())) {
            dto.setMeasurementReq("T");
        }
        if(isNullorEmpty(dto.getChartType())) {
            dto.setChartType("X");
        }
        if(isNullorEmpty(dto.getPchartPlotLcl())) {
            dto.setPchartPlotLcl("N");
        }
        if(isNullorEmpty(dto.getChartSubtype())) {
            dto.setChartSubtype("V");
        }
        if(isNull(dto.getAql())) {
            dto.setAql(BigDecimal.ZERO);
        }
        if(isNullorEmpty(dto.getChartLimitStyle())) {
            dto.setChartLimitStyle("N");
        }
        if(isNullorEmpty(dto.getBusinessUnit())) {
            dto.setBusinessUnit(req.getBusinessUnit());
        }
        if (isNullorEmpty(dto.getPartNumber())) {
            dto.setPartNumber("N/A");
        }
        if (isNullorEmpty(dto.getOperationCode())) {
            dto.setOperationCode("N/A");
        }
        dto.setCritType("C");
        dto.setWhoModified(userInfo.getLoginId());
        dto.setCritDate(utilDAO.getCurrentUTCDate());
        dto.setSpecMin(req.getMinimum());
        dto.setTarget(req.getTarget());
        dto.setSpecMax(req.getMaximum());
        dto.setSampleSize(req.getSampleSize());
        dto.setUnits2(req.getUnits2());
        dto.setMethod(req.getMethod());
        spcDAO.updateSaveCriteriaExt(dto, req.isIsNew());
        response.setCritSn(dto.getCritSn());
        return response;
    }

    public Long createRiSpcCriteria(SpcCriteria criterion, boolean isNew) {
        criterion.setModLinkFrom("RI");
        criterion.setWhoModified(userInfo.getLoginId());
        if (isNullorEmpty(criterion.getPartNumber())) {
            criterion.setPartNumber("N/A");
        }
        if (isNullorEmpty(criterion.getOperationCode())) {
            criterion.setOperationCode("N/A");
        }
        if (isNullorEmpty(criterion.getMeasurementReq())) {
            criterion.setMeasurementReq("T");
        }
        if (isNullorEmpty(criterion.getChartType())) {
            criterion.setChartType("X");
        }
        if (isNullorEmpty(criterion.getPchartPlotLcl())) {
            criterion.setPchartPlotLcl("N");
        }
        if (isNullorEmpty(criterion.getChartSubtype())) {
            criterion.setChartSubtype("V");
        }
        if (criterion.getAql() == null) {
            criterion.setAql(BigDecimal.ZERO);
        }
        if (isNullorEmpty(criterion.getUnits2())) {
            criterion.setUnits2("in");
        }
        if (criterion.getDisplayOrder() == null) {
            criterion.setDisplayOrder(0L);
        }
        if (criterion.getInstMtsn() == null) {
            criterion.setInstMtsn(0L);
        }
        if (isNullorEmpty(criterion.getChartLimitStyle())) {
            criterion.setChartLimitStyle("N");
        }
        criterion.setCritDate(utilDAO.getCurrentUTCDate());
        long response = spcDAO.updateSaveCriteria(criterion, isNew);
        return response;
    }

    public Long createRiSpcComCriteria(SpcCommCrit criterion, boolean isNew, Date transactionDate) {
        criterion.setModLinkFrom("RI");
        criterion.setWhoModified(userInfo.getLoginId());
        if (isNullorEmpty(criterion.getMeasurementReq())) {
            criterion.setMeasurementReq("T");
        }
        if (isNullorEmpty(criterion.getChartType())) {
            criterion.setChartType("X");
        }
        if (isNullorEmpty(criterion.getPchartPlotLcl())) {
            criterion.setPchartPlotLcl("N");
        }
        if (isNullorEmpty(criterion.getChartSubtype())) {
            criterion.setChartSubtype("V");
        }
        if (criterion.getAql() == null) {
            criterion.setAql(BigDecimal.ZERO);
        }
        if (isNullorEmpty(criterion.getUnits2())) {
            criterion.setUnits2("in");
        }
        if (criterion.getDisplayOrder() == null) {
            criterion.setDisplayOrder(0L);
        }
        if (criterion.getInstMtsn() == null) {
            criterion.setInstMtsn(0L);
        }
        if (isNullorEmpty(criterion.getChartLimitStyle())) {
            criterion.setChartLimitStyle("N");
        }
        criterion.setCritDate(isNull(transactionDate) ? utilDAO.getCurrentUTCDate() : transactionDate);
        long response = spcDAO.updateSaveComCriteria(criterion, isNew);
        return response;
    }

    public BaseDTO validateSfeCommCrit(Session session, SpcSfeCommCritValidationDTO req, boolean isNew) {
        BaseDTO response = new BaseDTO();
        if (isNull(req.getMinimum())) {
            response.setMessage("INVALID_MINIMUM");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (isNull(req.getTarget())) {
            response.setMessage("INVALID_TARGET");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (isNull(req.getMaximum())) {
            response.setMessage("INVALID_MAXIMUM");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (isNull(req.getSampleSize())) {
            response.setMessage("INVALID_SAMPLE_SIZE");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (req.getMinimum().compareTo(req.getTarget()) > 0) {
            response.setMessage("INVALID_MINIMUM");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (req.getMaximum().compareTo(req.getTarget()) < 0) {
            response.setMessage("INVALID_MAXIMUM");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if (req.getSampleSize() <= 0) {
            response.setMessage("INVALID_SAMPLE_SIZE");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if(isNew) {
            List<SpcCommCrit> commCriteria =
                spcDAO.getComCriteria(session, req.getBusinessUnit(), req.getLabel());
            for(SpcCommCrit commCrit : commCriteria) {
                if("SFE".equals(commCrit.getModLinkFrom())) {
                    response.setMessage("INVALID_SFE_CRIT_CODE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
        }
        return response;
    }

    public SpcPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        SpcPwadmin spcPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), SpcPwadmin.class);
        SpcPwAdminResponseDTO response = new SpcPwAdminResponseDTO();
        response.setSpcPwadmin(spcPwadmin);
        return response;
    }

    public SpcSessionLinkCheckResponseDTO checkSpcSessionLink(SpcSessionLinkCheckRequestDTO request) {
        SpcSessionLinkCheckResponseDTO response = new SpcSessionLinkCheckResponseDTO();
        SpcSession session = spcDAO.getSessionByModLink(request.getBusinessUnit(), request.getModLinkSn(), request.getModLinkFrom());
        response.setHasSpcSession(!isNull(session));
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        List<SpcSetupDTO> setups = spcSetupDAO.getSpcSetup(businessUnits);
        if (!setups.isEmpty()) {
            SpcSetupDTO setup = setups.get(0);
            response.setSpcParam("IP".equals(request.getModLinkFrom()) ? setup.getRemoveRsltForFromip() : setup.getRemoveRsltForFromri());
        } else {
            response.setSpcParam("N");
        }
        return response;
    }

    public void recalculateSpcSessionsAfterDelete(String businessUnit, SpcSession deletedSession) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<SpcSession> sessionsToRecalculate = spcDAO.listSessionsAfter(businessUnits,
                deletedSession.getSessionSn(), deletedSession.getPartNumber(),
                deletedSession.getPartRevision(), deletedSession.getOperationCode(), 25);
        if (sessionsToRecalculate.isEmpty()) return;
        List<SpcSetupDTO> setups = spcSetupDAO.getSpcSetup(businessUnits);
        if (setups.isEmpty()) return;
        SpcSetupDTO setup = setups.get(0);
        for (SpcSession session : sessionsToRecalculate) {
            List<SpcResult> sessionResults = spcDAO.listResults(businessUnit, session.getSessionSn(), null, null);
            for (SpcResult existingResult : sessionResults) {
                long critSn = existingResult.getCritSn();
                SpcCriteria criterion = spcDAO.getCriteria(businessUnit, critSn);
                if (isNull(criterion)) {
                    SpcCommCrit commonCriterion = spcDAO.getComCriteria(businessUnit, critSn);
                    if (!isNull(commonCriterion)) {
                        criterion = new SpcCriteria();
                        copyProperties(commonCriterion, criterion);
                    }
                }
                if (isNull(criterion) || criterion.getSpecMax() == null || criterion.getSpecMin() == null
                        || criterion.getSpecMin().compareTo(criterion.getSpecMax()) > 0) continue;
                List<SpcSession> allSessions = spcDAO.listSessionsUpTo(businessUnits, session.getSessionSn(),
                        session.getPartNumber(), session.getPartRevision(), session.getOperationCode(), 25);
                List<List<SpcNumResult>> numResultSubgroups = new ArrayList<>();
                for (SpcSession aSession : allSessions) {
                    if ("T".equals(setup.getSkipObviousOut()) && !isNull(setup.getMaxMinFactor())
                            && session.getSessionSn() == aSession.getSessionSn() && !isNull(criterion.getTarget())) {
                        List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null);
                        List<SpcNumResult> filteredNumResults = new ArrayList<>();
                        for (SpcNumResult numResult : numResults) {
                            if (!isNull(numResult.getMeasure())) {
                                BigDecimal minMax = criterion.getSpecMax().subtract(criterion.getSpecMin())
                                        .multiply(new BigDecimal(setup.getMaxMinFactor()));
                                if (numResult.getMeasure().compareTo(minMax.add(criterion.getTarget())) <= 0
                                        && numResult.getMeasure().compareTo(criterion.getTarget().subtract(minMax)) >= 0) {
                                    filteredNumResults.add(numResult);
                                }
                            }
                        }
                        if (!filteredNumResults.isEmpty()) numResultSubgroups.add(filteredNumResults);
                    } else {
                        numResultSubgroups.add(spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null));
                    }
                }
                long pointCount = nestedCount(numResultSubgroups);
                List<BigDecimal> pointMeasures = new ArrayList<>((int) pointCount);
                for (List<SpcNumResult> subgroup : numResultSubgroups) {
                    for (SpcNumResult nr : subgroup) pointMeasures.add(nr.getMeasure());
                }
                List<List<BigDecimal>> subgroups = new ArrayList<>(numResultSubgroups.size());
                for (List<SpcNumResult> subgroup : numResultSubgroups) {
                    if (!subgroup.isEmpty()) {
                        List<BigDecimal> sg = new ArrayList<>(subgroup.size());
                        for (SpcNumResult nr : subgroup) {
                            if (!isNull(nr.getMeasure())) sg.add(nr.getMeasure());
                        }
                        subgroups.add(sg);
                    }
                }
                if (subgroups.isEmpty()) continue;
                List<BigDecimal> subgroupsXbar  = calculateSubgroupsXbar(subgroups);
                List<BigDecimal> subgroupsMin   = calculateSubgroupsMin(subgroups);
                List<BigDecimal> subgroupsMax   = calculateSubgroupsMax(subgroups);
                List<BigDecimal> subgroupsRange = calculateSubgroupsRange(subgroupsMin, subgroupsMax);
                BigDecimal xbarBar = subgroupsXbar.isEmpty() ? BigDecimal.ZERO : calculateAverage(subgroupsXbar);
                BigDecimal Rbar    = subgroupsRange.isEmpty() ? BigDecimal.ZERO : calculateAverage(subgroupsRange);
                BigDecimal xbarSigma = pointMeasures.isEmpty() ? BigDecimal.ZERO : calculateStdDeviation(pointMeasures, xbarBar);
                BigDecimal three = new BigDecimal("3");
                BigDecimal xbarSigmaTimes3 = xbarSigma.multiply(three);
                BigDecimal rangeSigma = subgroupsRange.isEmpty() ? BigDecimal.ZERO : calculateStdDeviation(subgroupsRange, Rbar);
                BigDecimal rangeSigmaTimes3 = rangeSigma.multiply(three);
                BigDecimal xucl = xbarBar.add(xbarSigmaTimes3);
                BigDecimal xlcl = xbarBar.subtract(xbarSigmaTimes3);
                BigDecimal rucl = Rbar.add(rangeSigmaTimes3);
                BigDecimal rlcl = Rbar.subtract(xbarSigmaTimes3).max(BigDecimal.ZERO);
                BigDecimal Cp;
                if (xbarSigma.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigma.compareTo(new BigDecimal("-0.000001")) < 0) {
                    Cp = criterion.getSpecMax().subtract(criterion.getSpecMin()).divide(xbarSigma.multiply(new BigDecimal("6")), mathContext);
                } else if (criterion.getSpecMax().subtract(criterion.getSpecMin()).compareTo(BigDecimal.ZERO) >= 0) {
                    Cp = new BigDecimal("9999999.999999");
                } else {
                    Cp = new BigDecimal("-9999999.999999");
                }
                BigDecimal Cpk;
                if (xbarSigmaTimes3.compareTo(new BigDecimal("0.000001")) > 0 || xbarSigmaTimes3.compareTo(new BigDecimal("-0.000001")) < 0) {
                    Cpk = xbarBar.subtract(criterion.getSpecMin()).divide(xbarSigmaTimes3, mathContext)
                            .min(criterion.getSpecMax().subtract(xbarBar).divide(xbarSigmaTimes3, mathContext));
                } else if (xbarBar.subtract(criterion.getSpecMin()).min(criterion.getSpecMax().subtract(xbarBar)).compareTo(BigDecimal.ZERO) >= 0) {
                    Cpk = new BigDecimal("9999999.999999");
                } else {
                    Cpk = new BigDecimal("-9999999.999999");
                }
                existingResult.setXbar(subgroupsXbar.get(subgroupsXbar.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setRange(subgroupsRange.get(subgroupsRange.size() - 1).setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setXucl(xucl.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setXlcl(xlcl.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setRucl(rucl.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setRlcl(rlcl.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setMinMeasure(calculateMin(subgroupsMin).setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setMaxMeasure(calculateMax(subgroupsMax).setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setCpClCalc(Cp.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setCpkClCalc(Cpk.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setXbarBar(xbarBar.setScale(6, RoundingMode.HALF_EVEN));
                existingResult.setRBar(Rbar.setScale(6, RoundingMode.HALF_EVEN));
                spcDAO.updateSaveResult(existingResult);
            }
        }
    }
}
