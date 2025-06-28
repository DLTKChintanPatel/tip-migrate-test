// LINT_TAG 6C5520FE8D3B534DE0CE66EED8477E90C04E9DEADACE8E65062BDCC62561F481
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author rs
 */
public class CaParetoListDTO extends Correct{
    private List<CalineD> ncLine;

    public List<CalineD> getCaLine() {
        return ncLine;
    }

    public void setCaLine(List<CalineD> ncLine) {
        this.ncLine = ncLine;
    }
}
