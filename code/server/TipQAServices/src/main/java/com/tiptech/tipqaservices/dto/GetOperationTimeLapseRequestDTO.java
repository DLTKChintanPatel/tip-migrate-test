// LINT_TAG BAA31939DE3F37CD97BC8B80804C8804DF01334432997F00DC2DCDF74556FF5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetOperationTimeLapseRequestDTO extends BaseRequestDTO {
    private long gOperationPk;
    private long gUiElementPk;
    
    public GetOperationTimeLapseRequestDTO() {
    
    }
    
    public GetOperationTimeLapseRequestDTO(long gOperationPk, long gUiElementPk) {
        this.gOperationPk = gOperationPk;
        this.gUiElementPk = gUiElementPk;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getgUiElementPk() {
        return gUiElementPk;
    }

    public void setgUiElementPk(long gUiElementPk) {
        this.gUiElementPk = gUiElementPk;
    }
}
