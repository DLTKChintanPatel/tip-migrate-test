// LINT_TAG 9D06FE85A166A3A702B38545C60A86FD8AC73DB20BD67D837C7327FACAB20F58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SpcMachineDAO;
import com.tiptech.tipqadatamodel.dao.SpcSetupDAO;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultRegisterResponseDTO;
import com.tiptech.tipqaservices.dto.SpcResultListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcResultListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.StringJoiner;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
    private EmailService emailService;
    
    public SpcSetupListResponseDTO listSpcSetups(SpcSetupListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        // businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SpcSetupDTO> spcSetupDTOs = spcSetupDAO.listSpcSetups(businessUnits, null);
        SpcSetupListResponseDTO response = new SpcSetupListResponseDTO();
        response.setSpcSetupList(spcSetupDTOs);
        return response;
    }
    
    public SpcSetupSaveResponseDTO saveSpcSetup(SpcSetupSaveRequestDTO request) {
        SpcSetupSaveResponseDTO response = new SpcSetupSaveResponseDTO();
        SpcSetupDTO dto = new SpcSetupDTO();
        copyProperties(request.getSpcSetup(), dto);
        dto.setRevisedBy(userInfo.getLoginId());
        if(dto.isCommentsUpdated()) {
            dto.setCommentsMtsn(memoService.saveMemo("SPC", dto.getBusinessUnit(), dto.getCommentsText(), dto.getCommentsMtsn()));
        }
        response.setSpcSetup(spcSetupDAO.saveSpcSetup(dto));
        return response;
    }
    
    public SpcMachineListResponseDTO listSpcMachines(SpcMachineListRequestDTO req) {
        SpcMachineListResponseDTO response = new SpcMachineListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<SpcMachines> spcMachines = spcMachineDAO.listSpcMachines(businessUnits, req);
        response.setSpcMachineList(spcMachines);
        return response;
    }
    
    public SpcMachineUpdateResponseDTO updateSaveSpcMachine(SpcMachineUpdateRequestDTO request) throws Exception {
        SpcMachineUpdateResponseDTO response = new SpcMachineUpdateResponseDTO();
        if(!isNullorEmpty(request.getSpcMachine().getMachine()) && !request.getSpcMachine().getMachine().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            SpcMachineListRequestDTO listRequest = new SpcMachineListRequestDTO();
            listRequest.setBusinessUnit(request.getSpcMachine().getBusinessUnit());
            listRequest.setMachine(request.getSpcMachine().getMachine());
            List<SpcMachines> findingCodes = spcMachineDAO.listSpcMachines(businessUnits, listRequest);
            if (!findingCodes.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_MACHINE_CODE");
            } else {
                if (!findingCodes.isEmpty() && !request.isIsNew()) {
                    request.getSpcMachine().setSpcMachinesPk(findingCodes.get(0).getSpcMachinesPk());
                }
                spcMachineDAO.updateSaveSpcMachine(request.getSpcMachine(), request.isIsNew());
                listRequest = new SpcMachineListRequestDTO();
                listRequest.setBusinessUnit(request.getSpcMachine().getBusinessUnit());
                listRequest.setMachine(request.getSpcMachine().getMachine());
                findingCodes = spcMachineDAO.listSpcMachines(businessUnits, listRequest);
                if (!findingCodes.isEmpty()) {
                    response.setSpcMachine(findingCodes.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_MACHINE_CODE");
        }
        return response;
    }
    
    public BaseDTO deleteOrReactivateSpcMachine(SpcMachineDeleteOrReactivateRequestDTO request) {
        return spcMachineDAO.deleteOrReactivateSpcMachine(request);
    }
    
    public SpcResultListResponseDTO listResults(SpcResultListRequestDTO request) {
        SpcResultListResponseDTO response = new SpcResultListResponseDTO();
        List<SpcResult> resultList;
        resultList = spcDAO.listResults(request.getBusinessUnit(), request.getSessionSn(), request.getCritSn(), null);
        response.setSpcResultList(resultList);
        return response;
    }
    
    public SpcNumResultListResponseDTO listNumResults(SpcNumResultListRequestDTO request) {
        SpcNumResultListResponseDTO response = new SpcNumResultListResponseDTO();
        List<SpcNumResult> numResultList;
        numResultList = spcDAO.listNumResults(request.getBusinessUnit(), request.getSessionSn(), request.getCritSn(), null);
        response.setSpcNumResultList(numResultList);
        return response;
    }
    
    public SpcNumResultRegisterResponseDTO registerNumResult(String businessUnit, long sessionSn, long critSn, BigDecimal measure, String moduleType) {
        SpcNumResultRegisterResponseDTO response = new SpcNumResultRegisterResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<SpcSetupDTO> setups = spcSetupDAO.listSpcSetups(businessUnits, null);
        SpcCriteria criteria = spcDAO.getCriteria(businessUnit, critSn);
        if(!isNull(criteria) && !setups.isEmpty()) {
            SpcSession session = spcDAO.getSession(businessUnit, sessionSn);
            SpcSetupDTO setup = setups.get(0);
            if(!"T".equals(setup.getRecordIpMeasure()) && "FROMIP".equals(session.getMachine())) {
                return response;
            } else if(!"T".equals(setup.getRecordRiMeasure()) && "FROMRI".equals(session.getMachine())) {
                return response;
            }
            long sampleSize = 1;
            if(!isNull(criteria.getSampleSize()) && criteria.getSampleSize() > 0) {
                sampleSize = criteria.getSampleSize();
            }
            spcDAO.registerNumResult(businessUnit, sessionSn, critSn, measure);
            long numResultCount = spcDAO.countNumResults(businessUnit, sessionSn, critSn);
            if(numResultCount == sampleSize) {
                List<SpcSession> allSessions = spcDAO.listSessions(businessUnit, criteria, 25);
                List<List<SpcNumResult>> numResultSubgroups = new ArrayList<>();
                for(SpcSession aSession : allSessions) {
                    numResultSubgroups.add(spcDAO.listNumResults(businessUnit, aSession.getSessionSn(), critSn, null));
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
                    List<BigDecimal> subgroup = new ArrayList<>(numResultSubgroup.size());
                    for (SpcNumResult numResult : numResultSubgroup) {
                        subgroup.add(numResult.getMeasure());
                    }
                    subgroups.add(subgroup);
                }
                List<BigDecimal> subgroupsXbar = calculateSubgroupsXbar(subgroups);
                List<BigDecimal> subgroupsMin = calculateSubgroupsMin(subgroups);
                List<BigDecimal> subgroupsMax = calculateSubgroupsMax(subgroups);
                List<BigDecimal> subgroupsRange = calculateSubgroupsRange(subgroupsMin, subgroupsMax);
                BigDecimal xbarBar = calculateAverage(subgroupsXbar);
                BigDecimal Rbar = calculateAverage(subgroupsRange);
                BigDecimal xbarSigma = calculateStdDeviation(pointMeasures, xbarBar);
                BigDecimal three = new BigDecimal("3");
                BigDecimal xbarSigmaTimes3 = xbarSigma.multiply(three);
                BigDecimal rangeSigma = calculateStdDeviation(subgroupsRange, Rbar);
                BigDecimal rangeSigmaTimes3 = rangeSigma.multiply(three);
                BigDecimal xucl = xbarBar.add(xbarSigmaTimes3);
                BigDecimal xlcl = xbarBar.subtract(xbarSigmaTimes3);
                BigDecimal rucl = Rbar.add(rangeSigmaTimes3);
                BigDecimal rlcl = Rbar.subtract(xbarSigmaTimes3).max(BigDecimal.ZERO);
                BigDecimal Cp = criteria.getSpecMax().subtract(criteria.getSpecMin()).divide(xbarSigma.multiply(new BigDecimal("6")));
                BigDecimal Cpk = xbarBar.subtract(criteria.getSpecMin()).divide(xbarSigmaTimes3).min(criteria.getSpecMax().subtract(xbarBar).divide(xbarSigmaTimes3));
                BigDecimal minMeasure = calculateMin(subgroupsMin);
                BigDecimal maxMeasure = calculateMax(subgroupsMax);
                long nextId = spcDAO.getNextResultId(criteria.getBusinessUnit(), criteria.getCritSn(), session.getOperationCode(), session.getPartNumber(), session.getMachine());
                List<SpcResult> results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
                SpcResult result;
                if(!results.isEmpty()) {
                    result = results.get(0);
                } else {
                    result = new SpcResult();
                }
                result.setResultId(nextId);
                result.setBusinessUnit(session.getBusinessUnit());
                result.setWorkOrder(session.getWorkOrder());
                result.setOperationCode(session.getOperationCode());
                result.setPartNumber(session.getPartNumber());
                result.setPartRevision(session.getPartRevision());
                result.setEmployee(session.getEmployee());
                result.setMachine(session.getMachine());
                result.setCritSn(criteria.getCritSn());
                result.setCritRev(criteria.getCritRev());
                result.setXbar(subgroupsXbar.get(subgroupsXbar.size() - 1));
                result.setRange(subgroupsRange.get(subgroupsRange.size() - 1));
                result.setXucl(xucl);
                result.setXlcl(xlcl);
                result.setRucl(rucl);
                result.setRlcl(rlcl);
                result.setMinMeasure(minMeasure);
                result.setMaxMeasure(maxMeasure);
                result.setCpClCalc(Cp);
                result.setCpkClCalc(Cpk);
                result.setXbarBar(xbarBar);
                result.setRBar(Rbar);
                result.setCritCodeOrder(0L);
                result.setCritGroupOrder(0L);
                spcDAO.saveOrUpdateResult(result);
                if ("T".equals(setup.getActivateControlRules())) {
                    evaluateControlRules(subgroupsXbar, xbarBar, xbarSigma, session, criteria, setup, true);
                    evaluateControlRules(subgroupsRange, Rbar, rangeSigma, session, criteria, setup, true);
                }
                results = spcDAO.listResults(businessUnit, sessionSn, critSn, 1);
                if(!results.isEmpty()) {
                    response.setResult(results.get(0));
                }
            }
            List<SpcNumResult> numResults = spcDAO.listNumResults(businessUnit, sessionSn, critSn, 1);
            if(!numResults.isEmpty()) {
                response.setNumResult(numResults.get(0));
            }
        }
        return response;
    }
        
    private <T> long nestedCount(List<List<T>> nested) {
        long count = 0;
        for(List<T> inside : nested) {
            count += inside.size();
        }
        return count;
    }
    
    private List<String> evaluateControlRules(List<BigDecimal> subgroups, BigDecimal xbarBar, BigDecimal sigma, SpcSession session, SpcCriteria criteria, SpcSetupDTO setup, boolean sendEmail) {
        List<String> events = executeWecoTests(subgroups, xbarBar, sigma, setup);
        if(events.stream().anyMatch(str -> "LAST_FAILED".equals(str))) {
            events.remove("LAST_FAILED");
            if(sendEmail) {
                if("FROMRI".equals(session.getMachine()) && "T".equals(setup.getSendRiViolationEmail())) {
                    sendEmail(setup.getRiEmailRecipient(), events, session, criteria);
                }
                if("FROMIP".equals(session.getMachine()) && "T".equals(setup.getSendIpViolationEmail())) {
                    sendEmail(setup.getIpEmailRecipient(), events, session, criteria);
                }
                //if("SFE".equals(moduleType) && "T".equals(setup.getSendShopViolationEmail())) {
                //    sendEmail(setup.getShopEmailRecipient(), events, session, criteria);
                //}
            }
            return events;
        }
        return new ArrayList<>();
    }
    
    private List<String> executeWecoTests(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma, SpcSetupDTO setup) {
        List<String> events = new ArrayList<>();
        boolean lastFailed = false;
        if("T".equals(setup.getWeco1OutsideZoneA())) {
            if(testWeco1OutsideZoneA(subgroups, mean, sigma)) {
                events.add("WECO_1_OUTSIDE_ZONE_A");
                lastFailed = true;
            }
        } else if("T".equals(setup.getWeco2Of3SuccInZoneA())) {
            switch(testWeco2Of3SuccInZoneA(subgroups, mean, sigma)) {
                case 2:
                    lastFailed = true;
                case 1:
                    events.add("WECO_2_OF_3_SUCC_IN_ZONE_A");
                default:
                    break;
            }
        } else if("T".equals(setup.getWeco4Of5SuccInZoneB())) {
            switch(testWeco4Of5SuccInZoneB(subgroups, mean, sigma)) {
                case 2:
                    lastFailed = true;
                case 1:
                    events.add("WECO_4_OF_5_SUCC_IN_ZONE_B");
                default:
                    break;
            }
        } else if("T".equals(setup.getWeco8SuccInZoneC())) {
            if(testWeco8SuccInZoneC(subgroups, mean)) {
                events.add("WECO_8_SUCC_IN_ZONE_C");
                lastFailed = true;
            }
        } else if("T".equals(setup.getWeco6ConsTrend())) {
            if(testWeco6ConsTrend(subgroups)) {
                events.add("WECO_6_CONS_TREND");
                lastFailed = true;
            }
        } else if("T".equals(setup.getWeco14ConsAlt())) {
            if(testWeco14ConsAlt(subgroups, mean)) {
                events.add("WECO_14_CONS_ALT");
                lastFailed = true;
            }
        } else if("T".equals(setup.getWeco8ConsNotInZoneC())) {
            if(testWeco8ConsNotInZoneC(subgroups, mean, sigma)) {
                events.add("WECO_8_CONS_NOT_IN_ZONE_C");
                lastFailed = true;
            }
        } else if("T".equals(setup.getWeco15ConsInZoneC()) && testWeco15ConsInZoneC(subgroups, mean, sigma)) {
            events.add("WECO_15_CONS_IN_ZONE_C");
            lastFailed = true;
        }
        if(lastFailed) {
            events.add("LAST_FAILED");
        }
        return events;
    }
    
    private boolean testWeco1OutsideZoneA(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma) {
        if(subgroups.isEmpty()) {
            return false;
        }
        BigDecimal point = subgroups.get(subgroups.size() - 1);
        BigDecimal sigmaTimes3 = sigma.multiply(new BigDecimal("3"));
        return (point.compareTo(mean.subtract(sigmaTimes3)) < 0) || (point.compareTo(mean.add(sigmaTimes3)) > 0);
    }

    private int testWeco2Of3SuccInZoneA(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma) {
        if(subgroups.size() < 3) {
            return 0;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 3);
        BigDecimal point1 = subgroups.get(subgroups.size() - 2);
        BigDecimal point2 = subgroups.get(subgroups.size() - 1);
        BigDecimal sigmaTimes2 = sigma.multiply(new BigDecimal("2"));
        int count = 0;
        count += (point0.compareTo(mean.subtract(sigmaTimes2)) < 0) || (point0.compareTo(mean.add(sigmaTimes2)) > 0) ? 1 : 0;
        count += (point1.compareTo(mean.subtract(sigmaTimes2)) < 0) || (point1.compareTo(mean.add(sigmaTimes2)) > 0) ? 1 : 0;
        if((point2.compareTo(mean.subtract(sigmaTimes2)) < 0) || (point2.compareTo(mean.add(sigmaTimes2)) > 0)) {
            if(count > 0) {
                return 2;
            } else {
                return 0;
            }
        }
        return count >= 2 ? 1 : 0;
    }
    
    private int testWeco4Of5SuccInZoneB(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma) {
        if(subgroups.size() < 5) {
            return 0;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 5);
        BigDecimal point1 = subgroups.get(subgroups.size() - 4);
        BigDecimal point2 = subgroups.get(subgroups.size() - 3);
        BigDecimal point3 = subgroups.get(subgroups.size() - 2);
        BigDecimal point4 = subgroups.get(subgroups.size() - 1);
        int count = 0;
        count += (point0.compareTo(mean.subtract(sigma)) < 0) || (point0.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point1.compareTo(mean.subtract(sigma)) < 0) || (point1.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point2.compareTo(mean.subtract(sigma)) < 0) || (point2.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point3.compareTo(mean.subtract(sigma)) < 0) || (point3.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        if((point4.compareTo(mean.subtract(sigma)) < 0) || (point4.compareTo(mean.add(sigma)) > 0)) {
            if(count > 3) {
                return 2;
            } else {
                return 0;
            }
        }
        return count >= 4 ? 1 : 0;
    }
    
    private boolean testWeco8SuccInZoneC(List<BigDecimal> subgroups, BigDecimal mean) {
        if(subgroups.size() < 8) {
            return false;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 8);
        BigDecimal point1 = subgroups.get(subgroups.size() - 7);
        BigDecimal point2 = subgroups.get(subgroups.size() - 6);
        BigDecimal point3 = subgroups.get(subgroups.size() - 5);
        BigDecimal point4 = subgroups.get(subgroups.size() - 4);
        BigDecimal point5 = subgroups.get(subgroups.size() - 3);
        BigDecimal point6 = subgroups.get(subgroups.size() - 2);
        BigDecimal point7 = subgroups.get(subgroups.size() - 1);
        int countBelow = 0;
        int countAbove = 0;
        countBelow += point0.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point1.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point2.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point3.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point4.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point5.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point6.compareTo(mean) < 0 ? 1 : 0;
        countBelow += point7.compareTo(mean) < 0 ? 1 : 0;
        countAbove += point0.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point1.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point2.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point3.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point4.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point5.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point6.compareTo(mean) > 0 ? 1 : 0;
        countAbove += point7.compareTo(mean) > 0 ? 1 : 0;
        return (countBelow == 8) || (countAbove == 8);
    }
    
    private boolean testWeco6ConsTrend(List<BigDecimal> subgroups) {
        if(subgroups.size() < 6) {
            return false;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 6);
        BigDecimal point1 = subgroups.get(subgroups.size() - 5);
        BigDecimal point2 = subgroups.get(subgroups.size() - 4);
        BigDecimal point3 = subgroups.get(subgroups.size() - 3);
        BigDecimal point4 = subgroups.get(subgroups.size() - 2);
        BigDecimal point5 = subgroups.get(subgroups.size() - 1);
        int countBelow = 0;
        int countAbove = 0;
        countBelow += point1.compareTo(point0) < 0 ? 1 : 0;
        countBelow += point2.compareTo(point1) < 0 ? 1 : 0;
        countBelow += point3.compareTo(point2) < 0 ? 1 : 0;
        countBelow += point4.compareTo(point3) < 0 ? 1 : 0;
        countBelow += point5.compareTo(point4) < 0 ? 1 : 0;
        countAbove += point1.compareTo(point0) > 0 ? 1 : 0;
        countAbove += point2.compareTo(point1) > 0 ? 1 : 0;
        countAbove += point3.compareTo(point2) > 0 ? 1 : 0;
        countAbove += point4.compareTo(point3) > 0 ? 1 : 0;
        countAbove += point5.compareTo(point4) > 0 ? 1 : 0;
        return (countBelow == 5) || (countAbove == 5);
    }

    private boolean testWeco14ConsAlt(List<BigDecimal> subgroups, BigDecimal mean) {
        if(subgroups.size() < 14) {
            return false;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 14);
        BigDecimal point1 = subgroups.get(subgroups.size() - 13);
        BigDecimal point2 = subgroups.get(subgroups.size() - 12);
        BigDecimal point3 = subgroups.get(subgroups.size() - 11);
        BigDecimal point4 = subgroups.get(subgroups.size() - 10);
        BigDecimal point5 = subgroups.get(subgroups.size() - 9);
        BigDecimal point6 = subgroups.get(subgroups.size() - 8);
        BigDecimal point7 = subgroups.get(subgroups.size() - 7);
        BigDecimal point8 = subgroups.get(subgroups.size() - 6);
        BigDecimal point9 = subgroups.get(subgroups.size() - 5);
        BigDecimal point10 = subgroups.get(subgroups.size() - 4);
        BigDecimal point11 = subgroups.get(subgroups.size() - 3);
        BigDecimal point12 = subgroups.get(subgroups.size() - 2);
        BigDecimal point13 = subgroups.get(subgroups.size() - 1);
        int count = 0;
        if(point0.compareTo(mean) < 0) {
            count += point1.compareTo(mean) > 0 ? 1 : 0;
            count += point2.compareTo(mean) < 0 ? 1 : 0;
            count += point3.compareTo(mean) > 0 ? 1 : 0;
            count += point4.compareTo(mean) < 0 ? 1 : 0;
            count += point5.compareTo(mean) > 0 ? 1 : 0;
            count += point6.compareTo(mean) < 0 ? 1 : 0;
            count += point7.compareTo(mean) > 0 ? 1 : 0;
            count += point8.compareTo(mean) < 0 ? 1 : 0;
            count += point9.compareTo(mean) > 0 ? 1 : 0;
            count += point10.compareTo(mean) < 0 ? 1 : 0;
            count += point11.compareTo(mean) > 0 ? 1 : 0;
            count += point12.compareTo(mean) < 0 ? 1 : 0;
            count += point13.compareTo(mean) > 0 ? 1 : 0;
        } else if(point0.compareTo(mean) > 0) {
            count += point1.compareTo(mean) < 0 ? 1 : 0;
            count += point2.compareTo(mean) > 0 ? 1 : 0;
            count += point3.compareTo(mean) < 0 ? 1 : 0;
            count += point4.compareTo(mean) > 0 ? 1 : 0;
            count += point5.compareTo(mean) < 0 ? 1 : 0;
            count += point6.compareTo(mean) > 0 ? 1 : 0;
            count += point7.compareTo(mean) < 0 ? 1 : 0;
            count += point8.compareTo(mean) > 0 ? 1 : 0;
            count += point9.compareTo(mean) < 0 ? 1 : 0;
            count += point10.compareTo(mean) > 0 ? 1 : 0;
            count += point11.compareTo(mean) < 0 ? 1 : 0;
            count += point12.compareTo(mean) > 0 ? 1 : 0;
            count += point13.compareTo(mean) < 0 ? 1 : 0;
        }
        return count == 13;
    }
    
    private boolean testWeco8ConsNotInZoneC(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma) {
        if(subgroups.size() < 8) {
            return false;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 8);
        BigDecimal point1 = subgroups.get(subgroups.size() - 7);
        BigDecimal point2 = subgroups.get(subgroups.size() - 6);
        BigDecimal point3 = subgroups.get(subgroups.size() - 5);
        BigDecimal point4 = subgroups.get(subgroups.size() - 4);
        BigDecimal point5 = subgroups.get(subgroups.size() - 3);
        BigDecimal point6 = subgroups.get(subgroups.size() - 2);
        BigDecimal point7 = subgroups.get(subgroups.size() - 1);
        int count = 0;
        count += (point0.compareTo(mean.subtract(sigma)) < 0) || (point0.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point1.compareTo(mean.subtract(sigma)) < 0) || (point1.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point2.compareTo(mean.subtract(sigma)) < 0) || (point2.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point3.compareTo(mean.subtract(sigma)) < 0) || (point3.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point4.compareTo(mean.subtract(sigma)) < 0) || (point4.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point5.compareTo(mean.subtract(sigma)) < 0) || (point5.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point6.compareTo(mean.subtract(sigma)) < 0) || (point6.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        count += (point7.compareTo(mean.subtract(sigma)) < 0) || (point7.compareTo(mean.add(sigma)) > 0) ? 1 : 0;
        return count == 8;
    }
    
    private boolean testWeco15ConsInZoneC(List<BigDecimal> subgroups, BigDecimal mean, BigDecimal sigma) {
        if(subgroups.size() < 15) {
            return false;
        }
        BigDecimal point0 = subgroups.get(subgroups.size() - 15);
        BigDecimal point1 = subgroups.get(subgroups.size() - 14);
        BigDecimal point2 = subgroups.get(subgroups.size() - 13);
        BigDecimal point3 = subgroups.get(subgroups.size() - 12);
        BigDecimal point4 = subgroups.get(subgroups.size() - 11);
        BigDecimal point5 = subgroups.get(subgroups.size() - 10);
        BigDecimal point6 = subgroups.get(subgroups.size() - 9);
        BigDecimal point7 = subgroups.get(subgroups.size() - 8);
        BigDecimal point8 = subgroups.get(subgroups.size() - 7);
        BigDecimal point9 = subgroups.get(subgroups.size() - 6);
        BigDecimal point10 = subgroups.get(subgroups.size() - 5);
        BigDecimal point11 = subgroups.get(subgroups.size() - 4);
        BigDecimal point12 = subgroups.get(subgroups.size() - 3);
        BigDecimal point13 = subgroups.get(subgroups.size() - 2);
        BigDecimal point14 = subgroups.get(subgroups.size() - 1);
        int count = 0;
        count += (point0.compareTo(mean.subtract(sigma)) >= 0) && (point0.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point1.compareTo(mean.subtract(sigma)) >= 0) && (point1.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point2.compareTo(mean.subtract(sigma)) >= 0) && (point2.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point3.compareTo(mean.subtract(sigma)) >= 0) && (point3.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point4.compareTo(mean.subtract(sigma)) >= 0) && (point4.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point5.compareTo(mean.subtract(sigma)) >= 0) && (point5.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point6.compareTo(mean.subtract(sigma)) >= 0) && (point6.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point7.compareTo(mean.subtract(sigma)) >= 0) && (point7.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point8.compareTo(mean.subtract(sigma)) >= 0) && (point8.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point9.compareTo(mean.subtract(sigma)) >= 0) && (point9.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point10.compareTo(mean.subtract(sigma)) >= 0) && (point10.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point11.compareTo(mean.subtract(sigma)) >= 0) && (point11.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point12.compareTo(mean.subtract(sigma)) >= 0) && (point12.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point13.compareTo(mean.subtract(sigma)) >= 0) && (point13.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        count += (point14.compareTo(mean.subtract(sigma)) >= 0) && (point14.compareTo(mean.add(sigma)) <= 0) ? 1 : 0;
        return count == 15;
    }
    
    private void sendEmail(String recipient, List<String> events, SpcSession session, SpcCriteria criteria) {
        StringJoiner eventJoiner = new StringJoiner(" ");
        for(String event : events) {
            eventJoiner.add(event);
        }
        String criteriaInfo = !isNull(criteria.getCritCode()) ? criteria.getCritCode() : ((Long)criteria.getCritSn()).toString();
        try {
            emailService.createEmailRecord(criteriaInfo + " " + session.getSessionSn(), "SPC", recipient, eventJoiner.toString(), 
                                             userInfo.getLoginId(), criteria.getBusinessUnit(), "", new ArrayList<>(), 
                                              "", 0, 0, null, null, null, null, false, false, "", "", "");
        } catch(Exception e) {
            throw new RuntimeException(e);
        }
    }
    
    private BigDecimal calculateStdDeviation(List<BigDecimal> values, BigDecimal average) {
        BigDecimal acc = BigDecimal.ZERO;
        for(BigDecimal value : values) {
            acc = acc.add(value.subtract(average).pow(2));
        }
        return bigSqrt(acc.divide(new BigDecimal(values.size())));        
    }
    
    private BigDecimal calculateAverage(List<BigDecimal> values) {
        BigDecimal sum = BigDecimal.ZERO;
        for(BigDecimal value : values) {
            sum = sum.add(value);
        }
        return sum.divide(new BigDecimal(values.size()));
    }
        
    private List<BigDecimal> calculateSubgroupsXbar(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for(List<BigDecimal> subgroup : subgroups) {
            results.add(calculateAverage(subgroup));
        }
        return results;
    }
    
    private List<BigDecimal> calculateSubgroupsMin(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for(List<BigDecimal> subgroup : subgroups) {
            results.add(calculateMin(subgroup));
        }
        return results;
    }

    private BigDecimal calculateMin(List<BigDecimal> numResults) {
        BigDecimal minimum = numResults.get(0);
        for(BigDecimal numResult : numResults) {
            minimum = minimum.min(numResult);
        }
        return minimum;
    }
    
    private List<BigDecimal> calculateSubgroupsMax(List<List<BigDecimal>> subgroups) {
        List<BigDecimal> results = new ArrayList<>(subgroups.size());
        for(List<BigDecimal> subgroup : subgroups) {
            results.add(calculateMax(subgroup));
        }
        return results;
    }

    private BigDecimal calculateMax(List<BigDecimal> numResults) {
        BigDecimal maximum = numResults.get(0);
        for(BigDecimal numResult : numResults) {
            maximum = maximum.max(numResult);
        }
        return maximum;
    }
    
    private List<BigDecimal> calculateSubgroupsRange(List<BigDecimal> mins, List<BigDecimal> maxs) {
        if(mins.size() != maxs.size()) {
            throw new IllegalArgumentException("Number of minimum and maximum values must match");
        }
        List<BigDecimal> results = new ArrayList<>(mins.size());
        for(int i = 0; i < mins.size(); i++) { 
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
        return sqrtNewtonRaphson(c, BigDecimal.ONE, BigDecimal.ONE.divide(SQRT_PRE));
    }
}