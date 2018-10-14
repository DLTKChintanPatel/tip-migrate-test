/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public abstract class RequestDTO {

    protected StringBuffer prepBuffer () {
        StringBuffer message = new StringBuffer( 500 );
        message.append( "Expects a value for the following :" );
        message.append( "\nReceived the values :" );
        return message;
    }

    protected StringBuffer addMessage ( StringBuffer message, String val ) {
        StringBuffer res = message;
        if ( res == null ) {
            res = prepBuffer();
        }
        res.append( val );
        return res;
    }

    protected abstract StringBuffer validateMsg ();

    public boolean validate () {

        StringBuffer message = validateMsg();
        if ( message != null ) {
            throw new IllegalArgumentException( message.toString() );
        }

        return true;
    }
}
