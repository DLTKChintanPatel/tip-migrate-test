// LINT_TAG 786186182017817B91CB2B841D30C3E02776F4A7E21F9C9CACAEC8746C844B51
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.io.Serializable;
import org.hibernate.type.Type;

/**
 *
 * @author tab
 */
public class TipQAInterceptor extends org.hibernate.EmptyInterceptor {
    @Override
    public boolean onLoad(Object entity, Serializable id, Object[] state, String[] propertyNames, Type[] types) {
        System.out.println(entity.toString());
        return super.onLoad(entity, id, state, propertyNames, types);
    }
}
