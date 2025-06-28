// LINT_TAG FB0A17294AF0A2BA173068D03520A4569438FCFD1BF6D69DFC0D045DFC3C2864
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeHistListResponseDTO extends BaseDTO{
    List<CaTypeHist> caTypeHistList;

    public List<CaTypeHist> getCaTypeHistList() {
        return caTypeHistList;
    }

    public void setCaTypeHistList(List<CaTypeHist> caTypeHistList) {
        this.caTypeHistList = caTypeHistList;
    }
    
}
