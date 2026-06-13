import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportskApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportskApi';

        displayName = 'Apisetu Gov Transportsk API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportsk/apisetu-gov-transportsk.svg', dark: 'file:../nodes/ApisetuGovTransportsk/apisetu-gov-transportsk.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportsk/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportsk/v3',
                        description: 'The base URL of your Apisetu Gov Transportsk API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
