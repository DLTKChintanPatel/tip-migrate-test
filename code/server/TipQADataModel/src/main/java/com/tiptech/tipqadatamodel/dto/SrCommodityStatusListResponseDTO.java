// LINT_TAG EB7B2B1B5EDFCE913E15ABF1754FC9A057117C6DA2A914367BD1E2DBD896CF4D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author jmc
 */
public class SrCommodityStatusListResponseDTO extends BaseDTO {
 
    private List<SrCommodityStatusResponseDTO> commodityStatusResponseDTO;
    private String businessUnit;

    public SrCommodityStatusListResponseDTO() {
    }

    public List<SrCommodityStatusResponseDTO> getCommodityStatusResponseDTO() {
        return commodityStatusResponseDTO;
    }

    public void setCommodityStatusResponseDTO(List<SrCommodityStatusResponseDTO> commodityStatusResponseDTO) {
        this.commodityStatusResponseDTO = commodityStatusResponseDTO;
    }
 
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
