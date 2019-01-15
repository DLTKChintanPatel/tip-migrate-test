// LINT_TAG 1BEC5CA01287FC549E251FE67685CA78B4F165FD12F2A004F405B44A2B6CA815
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class ChProductComplaintListDTO extends ChBaseDTO {
    
//    private List<ChProductDTO> product;
//    private List<ChComplaintDTO> complaint;
    private List<ChProductComplaintDTO> chProductComplaint;

    public List<ChProductComplaintDTO> getChProductComplaint() {
        return chProductComplaint;
    }

    public void setChProductComplaint(List<ChProductComplaintDTO> chProductComplaint) {
        this.chProductComplaint = chProductComplaint;
    }
  
}
