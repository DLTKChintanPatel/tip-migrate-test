/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.PortalCaSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalChartSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalNcSummaryDTO;
import com.tiptech.tipqaservices.dto.PortalSummaryResponseDTO;
import com.tiptech.tipqaservices.dto.PortalVendorSummaryDTO;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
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
    
    @Autowired
    private BusinessUnitService businessUnitService;

    public PortalSummaryResponseDTO getPortalSummary(PortalRequestDTO req) throws Exception {
        PortalSummaryResponseDTO response = new PortalSummaryResponseDTO();

        response.setNcSummary(getNonconformanceSummary(req));
        response.setCaSummary(getCorrectiveActionSummary(req));
        response.setVendorSummary(getVendorSummary(req));

        setupChartSummaries(req, response);

        return response;
    }

    private void setupChartSummaries(PortalRequestDTO req, PortalSummaryResponseDTO repsonse) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        
        SrVendorLetter vendorLetter = supplierRatingDAO.getChartPeriods(businessUnits);

        repsonse.setDeliverySummary(getDeliverySummary(req, vendorLetter.getPeriodsDelvryChart()));
        repsonse.setQualitySummary(getQualitySummary(req, vendorLetter.getPeriodsQualityChart()));
    }

    private List<PortalChartSummaryDTO> getDeliverySummary(PortalRequestDTO request, long chartPeriod) throws Exception {
        List<PortalChartSummaryDTO> deliverySummary = new ArrayList();
        long numberOfYears = (12/chartPeriod);

        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();

        List<String> supList = new ArrayList();
        if ( !StringHelper.isNullorEmpty(request.getSupplier()) ) {
            supList.add(request.getSupplier());
        }
        monthlyResultRequest.setSupplier(supList);
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());
        monthlyResultRequest.setSiteCode(request.getSiteCode());

        if (numberOfYears == 0) {
            numberOfYears = 1;
        }

        String label;
        String activity;
        long qtyTotal;

        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest);

        for(SupplierRating rate : ratingResponse) {
            PortalChartSummaryDTO dto = new PortalChartSummaryDTO();

            dto.setBusinessUnit(rate.getBusinessUnit());
            dto.setSupplier(rate.getSupplier());
            dto.setSiteCode(rate.getSiteCode());

            qtyTotal = rate.getPiecesTotal().longValue();
            activity = rate.getRiActivity();
            label = constructLabel(rate.getRatingMonth(), rate.getRatingYear(),
                    ("A".equals(activity) || "N".equals(activity) || ("R".equals(activity) && qtyTotal == 0)));

            dto.setLabel(label);
            dto.setRating(rate.getRiDelivery());

            deliverySummary.add(dto);
        }

        return deliverySummary;
    }

    private List<PortalChartSummaryDTO> getQualitySummary(PortalRequestDTO request, long chartMonths) throws Exception {
        List<PortalChartSummaryDTO> qualitySummary = new ArrayList();
        long numberOfYears = (chartMonths / 12);
        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();

        List<String> supList = new ArrayList();
        if ( !StringHelper.isNullorEmpty(request.getSupplier()) ) {
            supList.add(request.getSupplier());
        }
        monthlyResultRequest.setSupplier(supList);
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());
        monthlyResultRequest.setSiteCode(request.getSiteCode());

        if (numberOfYears == 0) {
            numberOfYears = 1;
        }

        String label;
        String activity;
        long qtyAccPlusRej, ncQty, caTotal;

        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest);

//        List<SrVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(req.getSupplier(),
//                req.getBusinessUnit(), req.getSiteCode(), req.getActivateSupplierBySiteCode(), numberOfYears);

        for(SupplierRating rate : ratingResponse) {
            PortalChartSummaryDTO dto = new PortalChartSummaryDTO();

            dto.setBusinessUnit(rate.getBusinessUnit());
            dto.setSupplier(rate.getSupplier());
            dto.setSiteCode(rate.getSiteCode());

            qtyAccPlusRej = (rate.getLotAccept().add(rate.getLotReject())).longValue();
            ncQty = rate.getNcOverallLots().longValue();
            caTotal = rate.getCaTotal().longValue();
            activity = rate.getRiActivity();

            label = constructLabel(rate.getRatingMonth(), rate.getRatingYear(),
                    ("N".equals(activity)
                            || ("R".equals(activity)
                                    && (qtyAccPlusRej == 0)
                                    && (ncQty == 0)
                                    && (caTotal == 0))
                            ));


            dto.setLabel(label);
            dto.setRating(rate.getOverall1Month());

            qualitySummary.add(dto);
        }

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
