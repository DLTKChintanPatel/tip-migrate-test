// LINT_TAG 4319610B73E84D4AAB9DC1A8F227B5922F9075C3C62FC9F6775C2743259FE421
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class TcmRequalificationRequestDTO extends BaseRequestDTO {
    private TcmInventoryRequalification requalificationRecord;
    private String commentText;
    private boolean commentUpdated;
}
