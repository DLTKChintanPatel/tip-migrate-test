// LINT_TAG B7B1E65C430ABEDED197F496074673EA2FB87E1644FEC819B8758A51A919EDFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportTypeListResponseDTO extends BaseDTO {

    private List<String> amTypeList;
    private List<String> apqTypeList;
    private List<String> caTypeList;
    private List<String> chTypeList;
    private List<String> dmTypeList;
    private List<String> gtTypeList;
    private List<String> ipTypeList;
    private List<String> ncTypeList;
    private List<String> rskTypeList;
    private List<String> srCategoryList;

    public List<String> getAmTypeList() {
        return amTypeList;
    }

    public void setAmTypeList(List<String> amTypeList) {
        this.amTypeList = amTypeList;
    }

    public List<String> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<String> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }

    public List<String> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<String> caTypeList) {
        this.caTypeList = caTypeList;
    }

    public List<String> getChTypeList() {
        return chTypeList;
    }

    public void setChTypeList(List<String> chTypeList) {
        this.chTypeList = chTypeList;
    }

    public List<String> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<String> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }

    public List<String> getGtTypeList() {
        return gtTypeList;
    }

    public void setGtTypeList(List<String> gtTypeList) {
        this.gtTypeList = gtTypeList;
    }

    public List<String> getIpTypeList() {
        return ipTypeList;
    }

    public void setIpTypeList(List<String> ipTypeList) {
        this.ipTypeList = ipTypeList;
    }

    public List<String> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<String> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }

    public List<String> getRskTypeList() {
        return rskTypeList;
    }

    public void setRskTypeList(List<String> rskTypeList) {
        this.rskTypeList = rskTypeList;
    }

    public List<String> getSrCategoryList() {
        return srCategoryList;
    }

    public void setSrCategoryList(List<String> srCategoryList) {
        this.srCategoryList = srCategoryList;
    }
}
