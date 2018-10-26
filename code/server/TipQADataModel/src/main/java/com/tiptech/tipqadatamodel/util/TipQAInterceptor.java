// LINT_TAG EF8A8E0235B632EDCF137CBAB3EC2826D3965537DAC296093FA6CB051C6E9D9F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.DomainBase;
import com.tiptech.tipqadatamodel.domain.ExportLicensePartInfo;
import com.tiptech.tipqadatamodel.domain.ExportLicensePartsInfo;
import java.io.Serializable;
import java.util.Map;
import org.hibernate.type.Type;

/**
 *
 * @author tab
 */
public class TipQAInterceptor extends org.hibernate.EmptyInterceptor {
    TipQAInterceptor() {
        System.out.println("INITIALIZING");
    }
    
    @Override
    public boolean onLoad(Object entity, Serializable id, Object[] state, String[] propertyNames, Type[] types) {
        boolean found = false;
        if(entity != null && entity instanceof DomainBase) {
            StringBuilder builder = new StringBuilder(2048);
            for(int i = 0; i < propertyNames.length; i++) {
                String propertyName = propertyNames[i].toLowerCase();
                if(propertyName.startsWith("part") || propertyName.startsWith("pn")) {
                    synchronized(ExportLicensePartsInfo.getInstance()) {
                        Map<String, ExportLicensePartInfo> exportLicensePartsInfo = ExportLicensePartsInfo.getInstance().getExportLicensePartsInfo();
                        if(state[i] != null && state[i] instanceof String) {
                            ExportLicensePartInfo info = exportLicensePartsInfo.get((String)state[i]);
                            if(info != null) {
                                DomainBase domainBase = (DomainBase)entity;
                                domainBase.setPartIsProprietary(info.getProprietary());
                                domainBase.setPartHasCountryCode(info.getCountryCode());
                                domainBase.setPartHasCountryCodeRestrictions(info.getIsCountryCodeRestricted());
                                System.out.println("GOT PART FIELD: " + propertyNames[i] + " partIsProprietary: " + info.getProprietary() + " countryCode: " + info.getCountryCode() + " isCountryCodeRestricted: " + info.getIsCountryCodeRestricted());
                                found = true;
                            } else {
                                System.out.println("GOT PART FIELD: " + propertyNames[i] + " no data available ");
                            }
                        }
                    }
                }
            }
            if(found) {
                builder.append("Row with part: class: ");
                builder.append(entity.getClass().getName());
                builder.append(" fields:");
                for (int i = 0; i < propertyNames.length; i++) {
                    builder.append(" ");
                    builder.append(propertyNames[i]);
                    builder.append(": ");
                    if (state[i] != null) {
                        builder.append(state[i].toString());
                    } else {
                        builder.append("null");
                    }
                }
                System.out.println(builder.toString());
            } else {
                DomainBase domainBase = (DomainBase) entity;
                domainBase.setPartIsProprietary(false);
                domainBase.setPartHasCountryCode(null);
                domainBase.setPartHasCountryCodeRestrictions(false);
            }
        }
        return true;
    }
}
