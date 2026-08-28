from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    service_charge_amount: float = 20.0
    currency: str = "Bs"

    qpos_base_url: str = ""
    qpos_api_key: str = ""
    qpos_merchant_id: str = ""

    cors_origins: list[str] = ["http://localhost:5173"]


settings = Settings()
