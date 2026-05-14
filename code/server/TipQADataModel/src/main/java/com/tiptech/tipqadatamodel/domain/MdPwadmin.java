// LINT_TAG 9EE35FBD8F92EDCCC63AF793A2498F55A3A2B1A97339776A5EF55444662B9FD7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Getter
@Setter
@NoArgsConstructor
@ToString
@Entity
@Table(name = "MD_PWADMIN")
public class MdPwadmin extends DomainBase {
    @Column(name = "SECURITY_GROUP", nullable = false, length = 10)
    private String securityGroup;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "MD_PWADMIN_PK")
    private long mdPwadminPk;
    @Column(name = "ALLOW_MANAGE_HOST_ROUTING", nullable = false, length = 1)
    private String alwManageHostRouting;

    public String getParentRecordBusinessUnitKey() {
        return securityGroup + "-" + businessUnit;
    }
}