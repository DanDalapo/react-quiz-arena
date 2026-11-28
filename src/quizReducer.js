export const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
  lifelineUsed: false,
  hiddenOptions: [],
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start': {
      const nextQuestions = action.questions ?? state.questions
      return {
        ...state,
        questions: nextQuestions,
        status: 'active',
        index: 0,
        answer: null,
        points: 0,
        secondsLeft: nextQuestions.length * action.secondsPerQuestion,
        lifelineUsed: false,
        hiddenOptions: [],
      }
    }
    case 'answer': {
      const question = state.questions[state.index]
      let points = state.points
      if (action.option === question.answer) points = points + 10
      return { ...state, answer: action.option, points }
    }
    case 'fiftyFifty': {
      if (state.lifelineUsed || state.answer !== null) return state
      const question = state.questions[state.index]
      const wrongIndices = question.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== question.answer)
      const hiddenOptions = wrongIndices.slice(0, 2)
      return {
        ...state,
        lifelineUsed: true,
        hiddenOptions,
      }
    }
    case 'next':
      if (state.index + 1 === state.questions.length) {
        return { ...state, status: 'finished', hiddenOptions: [] }
      }
      return {
        ...state,
        index: state.index + 1,
        answer: null,
        hiddenOptions: [],
      }
    case 'tick':
      if (state.secondsLeft <= 1) {
        return { ...state, secondsLeft: 0, status: 'finished' }
      }
      return { ...state, secondsLeft: state.secondsLeft - 1 }
    case 'restart':
      return { ...state, status: 'ready', hiddenOptions: [] }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}