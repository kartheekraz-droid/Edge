import OpenAI from 'openai';

const openai = new OpenAI({
  dangerouslyAllowBrowser: true
}) 
const messages =[ 
    {
        role:'system',
        content:'your are a help full general knowledge expert.'
      },
    {
        role:'user',
        content:''
    }
]

const response = await openai.chat.completions.ceate({
    model:'gpt-4',
    messages: messages
})
