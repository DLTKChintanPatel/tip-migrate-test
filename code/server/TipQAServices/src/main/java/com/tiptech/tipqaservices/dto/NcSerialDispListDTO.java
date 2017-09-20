/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSerialDispListDTO {
    private List<NcSerialDisp> ncSerialDispList;

    public List<NcSerialDisp> getNcSerialDispList() {
        return ncSerialDispList;
    }

    public void setNcSerialDispList(List<NcSerialDisp> ncSerialDispList) {
        this.ncSerialDispList = ncSerialDispList;
    }

}
