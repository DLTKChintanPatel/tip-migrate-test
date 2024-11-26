// LINT_TAG 728ED10A8BF605E125430B87AA7BA1EFEF4F852743B7AF79A443E36F3BFADE1E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.utils;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.Charset;

import jakarta.xml.soap.Name;
import jakarta.xml.soap.SOAPElement;
import jakarta.xml.soap.SOAPEnvelope;
import jakarta.xml.soap.SOAPException;
import jakarta.xml.soap.SOAPHeader;
import jakarta.xml.soap.SOAPHeaderElement;
import jakarta.xml.soap.SOAPMessage;
import jakarta.xml.soap.SOAPPart;

import com.tiptech.tipqaservices.util.JwtTokenGenerator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ws.WebServiceMessage;
import org.springframework.ws.client.core.WebServiceMessageCallback;
import org.springframework.ws.soap.saaj.SaajSoapMessage;

import javax.xml.transform.TransformerException;

public class Ns1UserTokenWebServiceCallback implements WebServiceMessageCallback {
    final static Logger logger = LogManager.getLogger(Ns1UserTokenWebServiceCallback.class);
    private String username;
    private String password;

    public Ns1UserTokenWebServiceCallback(String username, String password) {
        this.username = username;
        this.password = password;
    }

    @Override
    public void doWithMessage(WebServiceMessage message) throws IOException, TransformerException {
        try {

            SaajSoapMessage saajSoapMessage = (SaajSoapMessage) message;

            SOAPMessage soapMessage = saajSoapMessage.getSaajMessage();

            SOAPPart soapPart = soapMessage.getSOAPPart();

            SOAPEnvelope soapEnvelope = soapPart.getEnvelope();

            SOAPHeader soapHeader = soapEnvelope.getHeader();

            Name headerElementName = soapEnvelope.createName(
                    "Security",
                    "NS1",
                    "http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
            );
            SOAPHeaderElement soapHeaderElement = soapHeader.addHeaderElement(headerElementName);

            SOAPElement usernameTokenSOAPElement = soapHeaderElement.addChildElement("UsernameToken", "NS1");

            SOAPElement userNameSOAPElement = usernameTokenSOAPElement.addChildElement("Username", "NS1");
            userNameSOAPElement.addTextNode(this.username);

            SOAPElement passwordSOAPElement = usernameTokenSOAPElement.addChildElement("Password", "NS1");

            passwordSOAPElement.addTextNode(this.password);

            soapMessage.saveChanges();
            //soapMessage.writeTo(System.out);
            logger.trace(getSoapMessageAsString(soapMessage));

        } catch (SOAPException soapException) {
            soapException.printStackTrace();
                throw new RuntimeException("Ns1UserTokenWebServiceCallback", soapException);

        } catch (Exception ex) {
            ex.printStackTrace();

        }
    }

    public static String getSoapMessageAsString(SOAPMessage message) {

        String result = "SOAPMessage is invalid.";
        try {
            final ByteArrayOutputStream os = new ByteArrayOutputStream();
            message.writeTo(os);
            os.close();
            result =  new String(os.toByteArray(), Charset.forName("UTF-8"));
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }


}
