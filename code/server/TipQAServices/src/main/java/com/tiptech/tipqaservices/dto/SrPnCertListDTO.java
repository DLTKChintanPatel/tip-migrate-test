// LINT_TAG 2FAB88BD4AC6B7F7272DA61C10BE0826177DA85E86EF031DC01C98EB1BD587A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationDTO;
import java.util.List;


public class SrPnCertListDTO extends BaseDTO{
    
    private List<SupplierPartCertificationDTO> pnCertifications;
    private boolean refreshGrid;

    public List<SupplierPartCertificationDTO> getPnCertifications() {
        return pnCertifications;
    }

    public void setPnCertifications(List<SupplierPartCertificationDTO> pnCertifications) {
        this.pnCertifications = pnCertifications;
    }

    public boolean isRefreshGrid() {
        return refreshGrid;
    }

    public void setRefreshGrid(boolean refreshGrid) {
        this.refreshGrid = refreshGrid;
    }

    @Override
    public String toString() {
        return "SrPnCertListDTO{" + "pnCertifications=" + pnCertifications + ", refreshGrid=" + refreshGrid + '}';
    }
    
}
