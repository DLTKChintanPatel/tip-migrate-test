// LINT_TAG 1C062206C14C4880562A8EDE9CC66B73C94840929E4384B8079FD42135A19F2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;

/**
 *
 * @author rs
 */
public class StandardTextListRequestDTO extends BaseRequestDTO{
    private GStandardText standardText;

    public GStandardText getStandardText() {
        return standardText;
    }

    public void setStandardText(GStandardText standardText) {
        this.standardText = standardText;
    }
}
