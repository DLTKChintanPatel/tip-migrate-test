// LINT_TAG A4248B0FC15F71D1AE43327686D7D622422F87B6E981405BB73380FB4D677ED7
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
import com.tiptech.tipqadatamodel.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    public BaseDTO registerNumResult(String businessUnit, long sessionSn, long critSn, BigDecimal measure, String moduleType) {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<SpcSetupDTO> setups = spcSetupDAO.listSpcSetups(businessUnits, null);
        SpcCriteria criteria = spcDAO.getCriteria(businessUnit, critSn);
        if(!isNull(criteria) && !setups.isEmpty()) {
            SpcSetupDTO setup = setups.get(0);
            if(!"T".equals(setup.getRecordIpMeasure()) && "IP".equals(moduleType)) {
                return response;
            } else if(!"T".equals(setup.getRecordRiMeasure()) && "RI".equals(moduleType)) {
                return response;
            }
            long sampleSize = 1;
            if(!isNull(criteria.getSampleSize()) && criteria.getSampleSize() > 0) {
                sampleSize = criteria.getSampleSize();
            }
            spcDAO.registerNumResult(businessUnit, sessionSn, critSn, measure);
            long numResultCount = spcDAO.countNumResults(businessUnit, sessionSn, critSn);
            if((numResultCount % sampleSize) == 0) {
                SpcSession currentSession = spcDAO.getSession(businessUnit, sessionSn);
                List<SpcSession> sessions = spcDAO.listSessions(businessUnit, criteria, 25);
                List<List<SpcNumResult>> numResultSubgroups = new ArrayList<>();
                for(SpcSession session : sessions) {
                    numResultSubgroups.add(spcDAO.listNumResults(businessUnit, session.getSessionSn(), critSn, null));
                }
                SpcResult newResult = computeResult(numResultSubgroups, currentSession, criteria, setup, moduleType);
                if(!isNull(newResult)) {}
            }
        }
        return null;
    }
    
    private SpcResult computeResult(List<List<SpcNumResult>> numResultSubgroups, SpcSession session, SpcCriteria criteria, SpcSetupDTO setup, String moduleType) {
        long pointCount = nestedCount(numResultSubgroups);
        List<BigDecimal> pointMeasures = new ArrayList<>((int)pointCount);
        for(List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
            for(SpcNumResult numResult : numResultSubgroup) {
                pointMeasures.add(numResult.getMeasure());
            }
        }
        List<List<BigDecimal>> subgroups = new ArrayList<>(numResultSubgroups.size());
        for(List<SpcNumResult> numResultSubgroup : numResultSubgroups) {
            List<BigDecimal> subgroup = new ArrayList<>(numResultSubgroup.size());
            for(SpcNumResult numResult : numResultSubgroup) {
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
        SpcResult result = new SpcResult();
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
        if ("T".equals(setup.getActivateControlRules())) {
            List<BigDecimal> recentSubgroupsXbar = new ArrayList<>(15);
            for(int i = subgroupsXbar.size() - 15; i < subgroupsXbar.size(); i++) {
                recentSubgroupsXbar.add(subgroupsXbar.get(i));
            }
            evaluateControlRules(recentSubgroupsXbar, xbarBar, xbarSigma, session, criteria, setup, moduleType);
        }
        return result;
    }
    
    private <T> long nestedCount(List<List<T>> nested) {
        long count = 0;
        for(List<T> inside : nested) {
            count += inside.size();
        }
        return count;
    }
    
    private void evaluateControlRules(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma, SpcSession session, SpcCriteria criteria, SpcSetupDTO setup, String moduleType) {
        List<String> events = new ArrayList<>();
        if("T".equals(setup.getWeco1OutsideZoneA())) {
            if(testWeco1OutsideZoneA(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_1_OUTSIDE_ZONE_A");
            }
        } else if("T".equals(setup.getWeco2Of3SuccInZoneA())) {
            if(testWeco2Of3SuccInZoneA(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_2_OF_3_SUCC_IN_ZONE_A");
            }
        } else if("T".equals(setup.getWeco4Of5SuccInZoneB())) {
            if(testWeco4Of5SuccInZoneB(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_4_OF_5_SUCC_IN_ZONE_B");
            }
        } else if("T".equals(setup.getWeco8SuccInZoneC())) {
            if(testWeco8SuccInZoneC(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_8_SUCC_IN_ZONE_C");
            }
        } else if("T".equals(setup.getWeco6ConsTrend())) {
            if(testWeco6ConsTrend(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_6_CONS_TREND");
            }
        } else if("T".equals(setup.getWeco14ConsAlt())) {
            if(testWeco14ConsAlt(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_14_CONS_ALT");
            }
        } else if("T".equals(setup.getWeco8ConsNotInZoneC())) {
            if(testWeco8ConsNotInZoneC(subgroupsXbar, xbarBar, sigma)) {
                events.add("WECO_8_CONS_NOT_IN_ZONE_C");
            }
        } else if("T".equals(setup.getWeco15ConsInZoneC()) && testWeco15ConsInZoneC(subgroupsXbar, xbarBar, sigma)) {
            events.add("WECO_15_CONS_IN_ZONE_C");
        }
        if(!events.isEmpty()) {
            if("RI".equals(moduleType) && "T".equals(setup.getSendRiViolationEmail())) {
                sendWecoEmail(setup.getRiEmailRecipient(), "RI", events, session, criteria);
            }
            if("IP".equals(moduleType) && "T".equals(setup.getSendIpViolationEmail())) {
                sendWecoEmail(setup.getIpEmailRecipient(), "IP", events, session, criteria);
            }
            if("SFE".equals(moduleType) && "T".equals(setup.getSendShopViolationEmail())) {
                sendWecoEmail(setup.getShopEmailRecipient(), "SFE", events, session, criteria);
            }
        }
    }
    
    private boolean testWeco1OutsideZoneA(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }

    private boolean testWeco2Of3SuccInZoneA(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private boolean testWeco4Of5SuccInZoneB(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private boolean testWeco8SuccInZoneC(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private boolean testWeco6ConsTrend(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }

    private boolean testWeco14ConsAlt(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private boolean testWeco8ConsNotInZoneC(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private boolean testWeco15ConsInZoneC(List<BigDecimal> subgroupsXbar, BigDecimal xbarBar, BigDecimal sigma) {
        if(!isNull(subgroupsXbar)) {}
        if(!isNull(xbarBar)) {}
        if(!isNull(sigma)) {}
        return false;
    }
    
    private void sendWecoEmail(String recipient, String moduleType, List<String> events, SpcSession session, SpcCriteria criteria) {
        if(!isNull(recipient)) {}
        if(!isNull(moduleType)) {}
        if(!isNull(events)) {}
        if(!isNull(session)) {}
        if(!isNull(criteria)) {}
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