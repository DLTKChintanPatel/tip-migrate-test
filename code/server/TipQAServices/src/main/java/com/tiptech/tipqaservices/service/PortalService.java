/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.PortalCaSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalChartSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalNcSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalSummaryResponseDTO;
import com.tiptech.tipqaservices.dto.PortalVendorSummaryDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service(value = "PortalService")
@Scope("singleton")
public class PortalService {
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @Autowired
    private CorrectiveActionService correctiveActionService;
    
    @Autowired
    private SupplierApprovalService supplierApprovalService;
    
    @Autowired
    private SupplierRatingDAO supplierRatingDAO;

    public PortalSummaryResponseDTO getPortalSummary(PortalRequestDTO req) throws Exception {
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, PortalRequestDTO.class));
        }
        PortalSummaryResponseDTO response = new PortalSummaryResponseDTO();
                
        response.setNcSummary(getNonconformanceSummary(req));
        response.setCaSummary(getCorrectiveActionSummary(req));
        response.setVendorSummary(getVendorSummary(req));

        setupChartSummaries(req, response);
        
        return response;
    }
    
    private void setupChartSummaries(PortalRequestDTO req, PortalSummaryResponseDTO response) throws Exception {
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, PortalRequestDTO.class));
        }
        if(isNull(response)){
            throw new IllegalArgumentException(objToString(response, PortalSummaryResponseDTO.class));
        }

// rjw 2/26/18 - Portal is deprecated, no need to worry about this
//        SrVendorLetter vendorLetter = supplierRatingDAO.getChartPeriods(req.getBusinessUnit(), req.getMasterBusinessUnit());
//        if(isNull(vendorLetter)){
//            throw new IllegalArgumentException(objToString(vendorLetter, SrVendorLetter.class));
//        }
//
//        response.setDeliverySummary(getDeliverySummary(req, vendorLetter.getPeriodsDelvryChart()));
//        response.setQualitySummary(getQualitySummary(req, vendorLetter.getPeriodsQualityChart()));
    }
    
    private List<PortalChartSummaryDTO> getDeliverySummary(PortalRequestDTO req, long chartPeriod) throws Exception {
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, PortalRequestDTO.class));
        }
        List<PortalChartSummaryDTO> deliverySummary = new ArrayList();
        long numberOfYears = (12/chartPeriod);
        
        if (numberOfYears == 0) {
            numberOfYears = 1;
        }
               
        String label;
        String activity;
        long qtyTotal;

// rjw 2/26/18 - Portal is deprecated, no need to worry about this        
//        List<SrVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(req.getSupplier(), 
//                req.getBusinessUnit(), req.getSiteCode(), req.getActivateSupplierBySiteCode(), numberOfYears);
//        
//        for(SrVendorRate rate : srVendorRates) {
//            PortalChartSummaryDTO dto = new PortalChartSummaryDTO();
//            
//            dto.setBusinessUnit(rate.getBusinessUnit());
//            dto.setSupplier(rate.getVNumber());
//            dto.setSiteCode(rate.getSiteCode());
//            
//            qtyTotal = rate.getQtyTotal().longValue();
//            activity = rate.getActivity();
//            label = constructLabel(rate.getRMnt(), rate.getRYr(), 
//                    ("A".equals(activity) || "N".equals(activity) || ("R".equals(activity) && qtyTotal == 0)));
//            
//            dto.setLabel(label);
//            dto.setRating(rate.getRiDelivery());
//            
//            deliverySummary.add(dto);
//        }
        
        return deliverySummary;
    }
    
    private List<PortalChartSummaryDTO> getQualitySummary(PortalRequestDTO req, long chartMonths) throws Exception {
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, PortalRequestDTO.class));
        }
        List<PortalChartSummaryDTO> qualitySummary = new ArrayList();
        long numberOfYears = (chartMonths / 12);
        
        if (numberOfYears == 0) {
            numberOfYears = 1;
        }
               
        String label;
        String activity;
        long qtyAccPlusRej, ncQty, caTotal;

// rjw 2/26/18 - Portal is deprecated, no need to worry about this        
//        List<SrVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(req.getSupplier(), 
//                req.getBusinessUnit(), req.getSiteCode(), req.getActivateSupplierBySiteCode(), numberOfYears);
//        
//        for(SrVendorRate rate : srVendorRates) {
//            PortalChartSummaryDTO dto = new PortalChartSummaryDTO();
//            
//            dto.setBusinessUnit(rate.getBusinessUnit());
//            dto.setSupplier(rate.getVNumber());
//            dto.setSiteCode(rate.getSiteCode());
//            
//            qtyAccPlusRej = (rate.getQtyAcc().add(rate.getQtyRej())).longValue();
//            ncQty = rate.getNcQty().longValue();
//            caTotal = rate.getCaTotal().longValue();
//            activity = rate.getActivity();
//            
//            label = constructLabel(rate.getRMnt(), rate.getRYr(), 
//                    ("N".equals(activity) 
//                            || ("R".equals(activity) 
//                                    && (qtyAccPlusRej == 0) 
//                                    && (ncQty == 0) 
//                                    && (caTotal == 0))
//                            ));
//                    
//            
//            dto.setLabel(label);
//            dto.setRating(rate.getQOverall());
//            
//            qualitySummary.add(dto);
//        }
        
        return qualitySummary;
    }
    
    private String constructLabel(long month, long year, boolean applyPostFix) throws Exception {
        String label = Long.toString(month) + "-" + Long.toString(year);

        Date date = new SimpleDateFormat("MM-yyyy").parse(label);
        label = new SimpleDateFormat("MMM-yy").format(date);

        if (applyPostFix) {
            label = label + System.lineSeparator() + "[N/A]";
        }
        
        return label;
    }
    
    private PortalNcSummaryDTO getNonconformanceSummary(PortalRequestDTO req) throws Exception {
        PortalNcSummaryDTO ncSummary = new PortalNcSummaryDTO();
        
        List<PortalNonconformanceResponseDTO> nonconformances = nonconformanceService.getPortalNonconformances(req);
        
        long totalOpen = 0;
        long waitingCause = 0;
        long underReview = 0;
        String status;
        
        for (PortalNonconformanceResponseDTO nc: nonconformances) {
            status = nc.getNcStatus();
            
            if (!"CLS".equals(status) && !"VD".equals(status)) {
                totalOpen += 1;
            }
            
            switch (status) {
                case "WCA": waitingCause += 1;
                    break;
                case "WD": underReview += 1;
                    break;
                default: break;
            }
        }
        
        ncSummary.setTotalOpen(totalOpen);
        ncSummary.setWaitingCause(waitingCause);
        ncSummary.setUnderReview(underReview);
        
        return ncSummary;
    }
    
    private PortalCaSummaryDTO getCorrectiveActionSummary(PortalRequestDTO req) throws Exception {
        PortalCaSummaryDTO caSummary = new PortalCaSummaryDTO();
        
        List<PortalCorrectiveActionResponseDTO> actions = correctiveActionService.getPortalCorrectiveActionRecords(req);
        
        long totalOpen = 0;
        long waitingCause = 0;
        long waitingApproval = 0;
        long waitingFollowup = 0;
        String status;
        
        for (PortalCorrectiveActionResponseDTO ca: actions) {
            status = ca.getCaStatus();
            
            if (!"CLS".equals(status) && !"VD".equals(status)) {
                totalOpen += 1;
            }
            
            switch (status) {
                case "WCA": waitingCause += 1;
                    break;
                case "WA": waitingApproval += 1;
                    break;
                case "WFL": waitingFollowup += 1;
                    break;
                default: break;
            }
        }
        
        caSummary.setTotalOpen(totalOpen);
        caSummary.setWaitingCause(waitingCause);
        caSummary.setWaitingApproval(waitingApproval);
        caSummary.setWaitingFollowup(waitingFollowup);
        
        return caSummary;
    }
    
    private PortalVendorSummaryDTO getVendorSummary(PortalRequestDTO req) throws Exception {
        PortalVendorSummaryDTO vendorSummary = new PortalVendorSummaryDTO();
        
        SupplierApprovalResponseDTO latestApproval = null;
        
        List<SupplierApprovalResponseDTO> approvals = supplierApprovalService.getSupplierApprovalHistory(req);
        
        String supplierStatus = "";
        String newStatus = "";
        String description = "";
        
        if (Objects.nonNull(approvals)) {
            latestApproval = approvals.get(0);
        }
        
        if (Objects.nonNull(latestApproval)) {
            supplierStatus = latestApproval.getSupplierStatus();
            newStatus = latestApproval.getMrpStatus();
            description = latestApproval.getDescription();
        }
        
        vendorSummary.setSupplierStatus(supplierStatus);
        vendorSummary.setNewStatus(newStatus);
        vendorSummary.setDescription(description);
        
        return vendorSummary;
    }
}
