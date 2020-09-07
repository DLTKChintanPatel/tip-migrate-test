// LINT_TAG 67203DD3D4EB1B05A77F09D73D1D58893FBA2B1F4F47696E7F403AD10BC4AFE9
package com.tiptech.tipqadatamodel.util;

import org.w3c.dom.Document;
import org.w3c.dom.ls.LSInput;

import javax.xml.XMLConstants;
import javax.xml.transform.Source;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamSource;
import javax.xml.validation.Schema;
import javax.xml.validation.SchemaFactory;
import javax.xml.validation.Validator;
import java.io.File;

public class QIFValidator {

    public boolean validateQIFFile(Document doc, String schemaPath) {
        try {
            SchemaFactory sf = SchemaFactory.newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI);
            sf.setResourceResolver(new QIFResourceResolver() {
                @Override
                public LSInput resolveResource(String type, String namespaceURI, String publicId, String systemId, String baseURI) {
                    return null;
                }
            });
            Source schemaFile = new StreamSource(new File(schemaPath));
            Schema schema = sf.newSchema(schemaFile);
            Validator validator = schema.newValidator();
            validator.validate(new DOMSource(doc));

            return true;
        } catch (Exception ex) {
            return false;
        }
    }
}
