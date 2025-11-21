export enum View {
    Chat = 'chat',
    Methodology = 'methodology',
    Team = 'team',
    Scaling = 'scaling',
    Agent = 'agent',
    Workshop = 'workshop',
    Success = 'success',
}

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    text: string;
    timestamp: number;
}
