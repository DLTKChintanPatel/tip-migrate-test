/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.GtCustTransResDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5595
 */
public class GtCustTransResposesListDTO extends BaseDTO{
    private List<GtCustTransResDTO> gtCustTransResposesList;

    public List<GtCustTransResDTO> getGtCustTransResposesList() {
        return gtCustTransResposesList;
    }

    public void setGtCustTransResposesList(List<GtCustTransResDTO> gtCustTransResposesList) {
        this.gtCustTransResposesList = gtCustTransResposesList;
    }

   
   
}
