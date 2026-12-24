export type Project = {
  title: string
  description: string
  codeUrl: string
  demoUrl: string
  /** «Demo» when absent. */
  demoLabel?: string
}

const space = (name: string) => ({
  demoUrl: `https://huggingface.co/spaces/JavierGuio/${name}`,
  codeUrl: `https://huggingface.co/spaces/JavierGuio/${name}/tree/main`,
})

export const aiLab: Project[] = [
  { title: 'Attention Explorer', description: 'See which words a transformer looks at, layer by layer and head by head, inside DistilGPT-2.', ...space('attention-explorer') },
  { title: 'MultiNER Studio', description: 'Finds people, places and companies in several languages with XLM-RoBERTa, and compares models.', ...space('MultiNER') },
  { title: 'Emotion Classifier', description: 'Reads the emotion in a sentence with a fine-tuned model.', ...space('emotion_classifier_dashboard') },
  { title: 'Text Generation Studio', description: 'Shows how greedy, beam and nucleus sampling change what the same model writes.', ...space('textGenerationStudio') },
  { title: 'Summarizer Hub', description: 'Puts TF-IDF, DistilBART, BART and T5 summaries of the same text side by side.', ...space('sumarizationHub') },
  { title: 'Question Answering', description: 'Finds the answer inside a text with DistilBERT, highlights it and says how sure it is.', ...space('QA_Demo') },
]

export const moreProjects: Project[] = [
  {
    title: 'Mateo Escape Room',
    description: 'A 3D escape room in the browser, to walk through and adjust the room before building it. Three.js; original concept by Mateo.',
    codeUrl: 'https://github.com/javierguioc/mateos-forest',
    demoUrl: 'https://javierguioc.github.io/mateos-forest/',
  },
  {
    title: 'ShopSync',
    description: 'A shopping cart with hexagonal architecture: business logic, infrastructure and adapters kept apart. Next.js and Node.js.',
    codeUrl: 'https://github.com/javierguioc/shopSync',
    demoUrl: 'https://youtu.be/tOBf70z6a0U',
    demoLabel: 'Video',
  },
]
