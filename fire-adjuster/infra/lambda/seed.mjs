import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = 'FireGuard-Adjusters';

const adjusters = [
    {
        adjusterId: 'ADJ-001',
        name: 'Sarah Mitchell',
        title: 'Senior Fire Claims Adjuster',
        credentials: 'CPCU, AIC',
        experience: 12,
        specialty: 'Residential fire damage',
        rating: 4.9,
        casesHandled: 340,
        bio: 'Sarah specializes in residential fire claims with over a decade of experience helping families recover. Known for her thorough assessments and compassionate approach.',
        availability: 'Available',
        responseTime: '< 15 min',
        region: 'Northeast',
        phone: '(555) 201-0001',
        email: 'sarah.mitchell@fireguard.example.com',
    },
    {
        adjusterId: 'ADJ-002',
        name: 'Marcus Chen',
        title: 'Commercial Fire Specialist',
        credentials: 'CPCU, ARM',
        experience: 15,
        specialty: 'Commercial & industrial fire damage',
        rating: 4.8,
        casesHandled: 510,
        bio: 'Marcus brings 15 years of expertise in commercial fire claims, from small businesses to large industrial facilities. His engineering background gives him an edge in structural assessments.',
        availability: 'Available',
        responseTime: '< 20 min',
        region: 'West Coast',
        phone: '(555) 201-0002',
        email: 'marcus.chen@fireguard.example.com',
    },
    {
        adjusterId: 'ADJ-003',
        name: 'Diana Reeves',
        title: 'Wildfire Claims Expert',
        credentials: 'AIC, CFDP',
        experience: 9,
        specialty: 'Wildfire & natural disaster claims',
        rating: 4.9,
        casesHandled: 275,
        bio: 'Diana is a wildfire claims specialist who has worked extensively in California and Colorado. She understands the unique challenges of wildfire recovery and navigates complex multi-policy claims.',
        availability: 'On Assignment',
        responseTime: '< 30 min',
        region: 'West / Mountain',
        phone: '(555) 201-0003',
        email: 'diana.reeves@fireguard.example.com',
    },
    {
        adjusterId: 'ADJ-004',
        name: 'James Okafor',
        title: 'Fire Investigation Adjuster',
        credentials: 'IAAI-CFI, CPCU',
        experience: 18,
        specialty: 'Fire origin & cause investigation',
        rating: 4.7,
        casesHandled: 620,
        bio: 'James is a certified fire investigator and adjuster with nearly two decades of experience. He works closely with fire departments and forensic teams to determine fire origin and ensure accurate claim processing.',
        availability: 'Available',
        responseTime: '< 15 min',
        region: 'Southeast',
        phone: '(555) 201-0004',
        email: 'james.okafor@fireguard.example.com',
    },
    {
        adjusterId: 'ADJ-005',
        name: 'Elena Vasquez',
        title: 'Residential Recovery Specialist',
        credentials: 'AIC, AINS',
        experience: 7,
        specialty: 'Residential fire & smoke damage',
        rating: 4.8,
        casesHandled: 190,
        bio: 'Elena focuses on helping homeowners through the entire recovery process, from initial assessment to final settlement. She is bilingual (English/Spanish) and known for her clear communication and fast turnaround.',
        availability: 'Available',
        responseTime: '< 10 min',
        region: 'Southwest',
        phone: '(555) 201-0005',
        email: 'elena.vasquez@fireguard.example.com',
    },
];

async function seed() {
    console.log(`Seeding ${adjusters.length} adjusters into ${TABLE_NAME}...`);

    for (const adjuster of adjusters) {
        await docClient.send(
            new PutCommand({
                TableName: TABLE_NAME,
                Item: adjuster,
            })
        );
        console.log(`  ✓ ${adjuster.name}`);
    }

    console.log('Done!');
}

seed().catch(console.error);
