import {
  CancellationToken,
  LanguageModelChatInformation,
  LanguageModelChatMessage,
  LanguageModelChatProvider,
  LanguageModelDataPart,
  LanguageModelResponsePart,
  LanguageModelTextPart,
  LanguageModelToolCallPart,
  LanguageModelToolResultPart,
  Progress,
  ProvideLanguageModelChatResponseOptions,
  ProviderResult,
} from 'vscode';

function getChatModelInfo(id: string, name: string): LanguageModelChatInformation {
  return {
    id,
    name,
    tooltip: 'A sample chat model for demonstration purposes.',
    family: 'sample-family',
    maxInputTokens: 120000,
    maxOutputTokens: 8192,
    version: '1.0.0',
    capabilities: {
      toolCalling: true,
      imageInput: true,
    },
  };
}

export class SampleChatModelProvider implements LanguageModelChatProvider {
  provideLanguageModelChatInformation(
    _options: { silent: boolean },
    _token: CancellationToken
  ): ProviderResult<LanguageModelChatInformation[]> {
    return [getChatModelInfo('test stop', 'Test Stop')];
  }
  async provideLanguageModelChatResponse(
    model: LanguageModelChatInformation,
    _messages: Array<LanguageModelChatMessage>,
    _options: ProvideLanguageModelChatResponseOptions,
    progress: Progress<LanguageModelResponsePart>,
    _token: CancellationToken
  ): Promise<void> {
    console.log(_token);

    let ab = new AbortController();
    _token.onCancellationRequested((e) => {
      console.log(e);
      ab.abort();
    });
    setInterval(() => {
      console.log(_token.isCancellationRequested);
    }, 1000);
    await new Promise<void>((res) => {
      setTimeout(() => {
        res();
      }, 99999999);
    });
  }
  async provideTokenCount(
    _model: LanguageModelChatInformation,
    _text: string | LanguageModelChatMessage,
    _token: CancellationToken
  ): Promise<number> {
    return 42;
  }
}
