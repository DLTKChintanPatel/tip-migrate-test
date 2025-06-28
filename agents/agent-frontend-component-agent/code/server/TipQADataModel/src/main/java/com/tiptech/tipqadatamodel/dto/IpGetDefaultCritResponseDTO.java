/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;

/**
 *
 * @author Anand
 */
public class IpGetDefaultCritResponseDTO extends BaseDTO{
    private IpCriteria criteria;

    public IpCriteria getCriteria() {
        return criteria;
    }

    public void setCriteria(IpCriteria criteria) {
        this.criteria = criteria;
    }

}
