// LINT_TAG B97CBE26B76D3B485255B9188E458CAB2F781CE6C067AAC6144E93A45920FDE4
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
