/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author rs
 */
public class NcParetoListDTO extends Nonconform{
    private List<NclineD> ncLine;

    public List<NclineD> getNcLine() {
        return ncLine;
    }

    public void setNcLine(List<NclineD> ncLine) {
        this.ncLine = ncLine;
    }
}
